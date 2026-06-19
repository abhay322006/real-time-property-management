import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaPlus,
  FaSearch,
  FaTools,
  FaClock,
  FaSpinner,
  FaCheckCircle,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  getRequests,
  createRequest,
  updateRequestStatus,
  deleteRequest,
} from "../services/maintenanceService";

import { getProperties } from "../services/propertyService";
import { getTenants } from "../services/tenantService";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";

export default function Maintenance() {

const [requests,setRequests]=useState([]);
const [properties,setProperties]=useState([]);
const [tenants,setTenants]=useState([]);

const [loading,setLoading]=useState(true);

const [showModal,setShowModal]=useState(false);

const [selected,setSelected]=useState(null);

const [search,setSearch]=useState("");

const [status,setStatus]=useState("");

const [formData,setFormData]=useState({
property:"",
tenant:"",
issueDescription:"",
status:"Pending",
resolutionDate:"",
});

const loadData = async()=>{

try{

const [maintenanceData, propertyData, tenantData] =
await Promise.all([
getRequests(),
getProperties(),
getTenants(),
]);

setRequests(maintenanceData);
setProperties(propertyData);
setTenants(tenantData);

}
catch(err){

console.log(err);

toast.error("Failed to load maintenance");

}
finally{

setLoading(false);

}

};


useEffect(()=>{

loadData();

},[]);



const handleSubmit = async(e)=>{

e.preventDefault();

try{

if(selected){

await updateRequestStatus(selected._id, payload);

toast.success("Maintenance updated");

}
else{

const payload = {
  ...formData,
  resolutionDate: formData.resolutionDate || null,
};

await createRequest(payload);

}


setShowModal(false);

setSelected(null);


await loadData();


}
catch (error) {

  console.log(error);

  console.log("STATUS:", error.response?.status);

  console.log("DATA:", error.response?.data);

  toast.error(
    error.response?.data?.message ||
    "Something went wrong"
  );

}

};



const handleDelete = async(id)=>{

try{

console.log("DELETE ID:", id);


const confirmDelete = window.confirm(
"Delete this maintenance request?"
);

if(!confirmDelete) return;


const response = await deleteRequest(id);


console.log("DELETE RESPONSE:", response);


toast.success("Maintenance deleted");


loadData();


}
catch(error){

console.log("DELETE ERROR:", error.response?.data || error);

toast.error("Delete failed");

}

};

const filteredRequests=useMemo(()=>{

return requests.filter((item)=>{

const matchesSearch=

item.issueDescription
?.toLowerCase()
.includes(search.toLowerCase())

||

(item.property?.title || "")
.toLowerCase()
.includes(search.toLowerCase())

||

(item.tenant?.name || "N/A")
.toLowerCase()
.includes(search.toLowerCase());

const matchesStatus=

status==="" ||

item.status===status;

return matchesSearch && matchesStatus;

});

},[requests,search,status]);
const total=requests.length;

const pending=requests.filter(
r=>r.status==="Pending"
).length;

const progress=requests.filter(
r=>r.status==="In Progress"
).length;

const completed=requests.filter(
r=>r.status==="Completed"
).length;
if(loading){

return <Loader/>;

}
console.log("Maintenance component rendered");
return (

<div className="space-y-8">

<motion.div

initial={{opacity:0,y:-40}}

animate={{opacity:1,y:0}}

transition={{duration:0.6}}

className="rounded-3xl overflow-hidden relative"

>

<div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700"/>

<div className="absolute inset-0 bg-black/20"/>

<div className="relative p-10 text-white">

<div className="flex flex-col lg:flex-row justify-between items-center gap-10">

<div>

<h1 className="text-5xl font-black">

Maintenance Dashboard

</h1>

<p className="mt-4 text-lg opacity-90">

Manage maintenance requests across all properties.

</p>

</div>

<Button

onClick={()=>{

setSelected(null);

setFormData({

property:"",

tenant:"",

issueDescription:"",

status:"Pending",

resolutionDate:"",

});

setShowModal(true);

}}

className="bg-white text-blue-700 hover:bg-gray-100"

>

<FaPlus/>

Add Request

</Button>

</div>

</div>

</motion.div>

<div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

<Card className="hover:shadow-xl transition-all">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">

Total Requests

</p>

<h2 className="text-4xl font-bold mt-2">

{total}

</h2>

</div>

<FaTools

size={40}

className="text-blue-600"

/>

</div>

</Card>

<Card className="hover:shadow-xl transition-all">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">

Pending

</p>

<h2 className="text-4xl font-bold text-yellow-500 mt-2">

{pending}

</h2>

</div>

<FaClock

size={40}

className="text-yellow-500"

/>

</div>

</Card>

<Card className="hover:shadow-xl transition-all">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">

In Progress

</p>

<h2 className="text-4xl font-bold text-blue-600 mt-2">

{progress}

</h2>

</div>

<FaSpinner

size={40}

className="text-blue-600 animate-spin"

/>

</div>

</Card>

<Card className="hover:shadow-xl transition-all">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">

Completed

</p>

<h2 className="text-4xl font-bold text-green-600 mt-2">

{completed}

</h2>

</div>

<FaCheckCircle

size={40}

className="text-green-600"

/>

</div>

</Card>

</div>

<Card>

<div className="grid lg:grid-cols-2 gap-5">

<div className="relative">

<FaSearch

className="absolute left-4 top-4 text-gray-400"

/>

<input

type="text"

placeholder="Search by property, tenant or issue..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500"

/>

</div>

<select

value={status}

onChange={(e)=>setStatus(e.target.value)}

className="border rounded-xl p-3"

>

<option value="">

All Status

</option>

<option value="Pending">

Pending

</option>

<option value="In Progress">

In Progress

</option>

<option value="Completed">

Completed

</option>

</select>

</div>

</Card>
<Card className="overflow-hidden p-0">

  <div className="overflow-x-auto">

    <table className="w-full">

      <thead className="bg-gray-100">

        <tr>

          <th className="p-4 text-left">Property</th>

          <th className="p-4 text-left">Tenant</th>

          <th className="p-4 text-left">Issue</th>

          <th className="p-4 text-left">Status</th>

          <th className="p-4 text-left">Resolution</th>

          <th className="p-4 text-center">Actions</th>

        </tr>

      </thead>

      <tbody>

        {filteredRequests.length === 0 ? (

          <tr>

            <td
              colSpan={6}
              className="text-center py-10 text-gray-500"
            >

              No Maintenance Requests Found

            </td>

          </tr>

        ) : (
            
          filteredRequests.map((request) => (

            <motion.tr

              key={request._id}

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              whileHover={{
                backgroundColor: "#f8fafc",
              }}

              className="border-t"

            >

              <td className="p-4 font-semibold">

                {request.property?.title || "-"}

              </td>

              <td className="p-4">

{
  request.tenant?.name 
  ||
  request.tenant?.fullName
  ||
  tenants.find(
    (t)=> t._id === request.tenant
  )?.name
  ||
  tenants.find(
    (t)=> t._id === request.tenant
  )?.fullName
  ||
  "-"
}

</td>

              <td className="p-4">

                {request.issueDescription}

              </td>

              <td className="p-4">

                <Badge

                  text={request.status}

                  color={
                    request.status === "Completed"
                      ? "green"
                      : request.status === "Pending"
                      ? "yellow"
                      : "blue"
                  }

                />

              </td>

              <td className="p-4">

                {request.resolutionDate
                  ? new Date(
                      request.resolutionDate
                    ).toLocaleDateString()
                  : "-"}

              </td>

              <td className="p-4">

                <div className="flex justify-center gap-2">

                  <Button

                    variant="secondary"

                    onClick={() => {

                      setSelected(request);

                      setFormData({

                        property:
                          request.property?._id || "",

                        tenant:
                          request.tenant?._id || "",

                        issueDescription:
                          request.issueDescription,

                        status:
                          request.status,

                        resolutionDate:
                          request.resolutionDate
                            ? request.resolutionDate.substring(
                                0,
                                10
                              )
                            : "",

                      });

                      setShowModal(true);

                    }}

                  >

                    <FaEdit />

                  </Button>

                  <Button

                    variant="danger"

                    onClick={() =>

                      handleDelete(request._id)

                    }

                  >

                    <FaTrash />

                  </Button>

                </div>

              </td>

            </motion.tr>

          ))

        )}

      </tbody>

    </table>

  </div>

</Card>

{/* ===========================
   ADD / EDIT MAINTENANCE MODAL
=========================== */}

{showModal && (
  <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">

    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl p-8"
    >

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-black">

          {selected ? "Update Maintenance" : "Create Maintenance"}

        </h2>

        <button
          onClick={() => setShowModal(false)}
          className="text-3xl hover:text-red-600 transition"
        >
          ×
        </button>

      </div>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >

        {/* Property */}

        <div>

          <label className="font-semibold mb-2 block">
            Property
          </label>

          <select
            value={formData.property}
            onChange={(e) =>
              setFormData({
                ...formData,
                property: e.target.value,
              })
            }
            required
            className="w-full border rounded-xl p-3"
          >

            <option value="">
              Select Property
            </option>

            {(properties || []).map((property) => (

              <option
                key={property._id}
                value={property._id}
              >

                {property.title}

              </option>

            ))}

          </select>

        </div>

        {/* Tenant */}

        <div>

          <label className="font-semibold mb-2 block">
            Tenant
          </label>

          <select
            value={formData.tenant}
            onChange={(e) =>
              setFormData({
                ...formData,
                tenant: e.target.value,
              })
            }
            required
            className="w-full border rounded-xl p-3"
          >

            <option value="">
              Select Tenant
            </option>

            {(tenants || []).map((tenant) => (

              <option
                key={tenant._id}
                value={tenant._id}
              >

                {tenant.name}

              </option>

            ))}

          </select>

        </div>

        {/* Issue */}

        <div className="md:col-span-2">

          <label className="font-semibold mb-2 block">
            Issue Description
          </label>

          <textarea
            rows={4}
            required
            value={formData.issueDescription}
            onChange={(e) =>
              setFormData({
                ...formData,
                issueDescription: e.target.value,
              })
            }
            className="w-full border rounded-xl p-3 resize-none"
          />

        </div>

        {/* Status */}

        <div>

          <label className="font-semibold mb-2 block">
            Status
          </label>

          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value,
              })
            }
            className="w-full border rounded-xl p-3"
          >

            <option>Pending</option>

            <option>In Progress</option>

            <option>Completed</option>

          </select>

        </div>

        {/* Resolution */}

        <div>

          <label className="font-semibold mb-2 block">
            Resolution Date
          </label>

          <input
            type="date"
            value={formData.resolutionDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                resolutionDate: e.target.value,
              })
            }
            className="w-full border rounded-xl p-3"
          />

        </div>

        <div className="md:col-span-2 flex justify-end gap-4 pt-4">

          <Button
            type="button"
            variant="secondary"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </Button>

          <Button type="submit">

            {selected ? "Update Request" : "Create Request"}

          </Button>

        </div>

      </form>

    </motion.div>

  </div>
)}

</div>
);
}