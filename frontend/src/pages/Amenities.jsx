import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaPlus,
  FaSearch,
  FaSwimmingPool,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import {
  getAmenities,
  createAmenity,
  updateAmenity,
  deleteAmenity,
} from "../services/amenityService";

import { getProperties } from "../services/propertyService";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Loader from "../components/ui/Loader";

export default function Amenities() {

const [loading,setLoading]=useState(true);

const [amenities,setAmenities]=useState([]);

const [properties,setProperties]=useState([]);

const [search,setSearch]=useState("");

const [status,setStatus]=useState("");

const [showModal,setShowModal]=useState(false);

const [selectedAmenity,setSelectedAmenity]=useState(null);

const [formData,setFormData]=useState({

name:"",

property:"",

availabilityStatus:true,

});

const loadData=async()=>{

try{

const [amenityData,propertyData]=await Promise.all([

getAmenities(),

getProperties(),

]);

setAmenities(amenityData);

setProperties(propertyData);

}

catch(error){

console.log(error);

toast.error("Failed to load amenities");

}

finally{

setLoading(false);

}

};

useEffect(()=>{

loadData();

},[]);

const filteredAmenities=useMemo(()=>{

return amenities.filter((item)=>{

const matchesSearch=

(item.name||"")

.toLowerCase()

.includes(search.toLowerCase())

||

(item.property?.title||"")

.toLowerCase()

.includes(search.toLowerCase());

const matchesStatus=

status===""

||

String(item.availabilityStatus)===status;

return matchesSearch && matchesStatus;

});

},[amenities,search,status]);

const total=amenities.length;

const available=

amenities.filter(

a=>a.availabilityStatus

).length;

const unavailable=

amenities.filter(

a=>!a.availabilityStatus

).length;

if(loading){

return <Loader/>;

}

return(

<div className="space-y-8">

<motion.div

initial={{opacity:0,y:-40}}

animate={{opacity:1,y:0}}

transition={{duration:0.5}}

className="rounded-3xl overflow-hidden relative"

>

<div className="absolute inset-0 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700"/>

<div className="absolute inset-0 bg-black/20"/>

<div className="relative p-10 text-white flex justify-between items-center">

<div>

<h1 className="text-5xl font-black">

Amenities Management

</h1>

<p className="mt-4 opacity-90 text-lg">

Manage all amenities across properties.

</p>

</div>

<Button

onClick={()=>{

setSelectedAmenity(null);

setFormData({

name:"",

property:"",

availabilityStatus:true,

});

setShowModal(true);

}}

className="bg-white text-indigo-700 hover:bg-gray-100"

>

<FaPlus/>

Add Amenity

</Button>

</div>

</motion.div>
<div className="grid lg:grid-cols-3 gap-6">

<Card className="hover:shadow-xl transition">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">
Total Amenities
</p>

<h2 className="text-4xl font-bold mt-2">
{total}
</h2>

</div>

<FaSwimmingPool
size={42}
className="text-indigo-600"
/>

</div>

</Card>

<Card className="hover:shadow-xl transition">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">
Available
</p>

<h2 className="text-4xl font-bold text-green-600 mt-2">
{available}
</h2>

</div>

<FaCheckCircle
size={42}
className="text-green-600"
/>

</div>

</Card>

<Card className="hover:shadow-xl transition">

<div className="flex justify-between items-center">

<div>

<p className="text-gray-500">
Unavailable
</p>

<h2 className="text-4xl font-bold text-red-600 mt-2">
{unavailable}
</h2>

</div>

<FaTimesCircle
size={42}
className="text-red-600"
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
placeholder="Search amenity or property..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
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

<option value="true">
Available
</option>

<option value="false">
Unavailable
</option>

</select>

</div>

</Card>

<Card className="overflow-hidden p-0">

<div className="overflow-x-auto">

<table className="w-full">

<thead className="bg-gray-100">

<tr>

<th className="p-4 text-left">
Amenity
</th>

<th className="p-4 text-left">
Property
</th>

<th className="p-4 text-left">
Status
</th>

<th className="p-4 text-center">
Actions
</th>

</tr>

</thead>

<tbody>

{filteredAmenities.length===0 ? (

<tr>

<td
colSpan={4}
className="text-center py-10 text-gray-500"
>

No Amenities Found

</td>

</tr>

) : (

filteredAmenities.map((item)=>(

<tr

key={item._id}

className="border-t hover:bg-gray-50 transition"

>

<td className="p-4 font-semibold">

{item.name}

</td>

<td className="p-4">

{item.property?.title || "Not Assigned"}

</td>

<td className="p-4">

<Badge

text={

item.availabilityStatus

? "Available"

: "Unavailable"

}

color={

item.availabilityStatus

? "green"

: "red"

}

/>

</td>

<td className="p-4">

<div className="flex justify-center gap-2">
<Button
variant="secondary"
className="p-3"
onClick={()=>{
setSelectedAmenity(item);

setFormData({
name:item.name,
property:item.property?._id || "",
availabilityStatus:item.availabilityStatus,
});

setShowModal(true);
}}
>

<FaEdit/>

</Button>

<Button
variant="danger"
className="p-3"
onClick={async()=>{

if(!window.confirm("Delete this amenity?")) return;

try{

await deleteAmenity(item._id);

toast.success("Amenity deleted");

loadData();

}

catch(error){

console.log(error);

toast.error("Delete failed");

}

}}

>

<FaTrash/>

</Button>

</div>

</td>

</tr>

))

)}

</tbody>

</table>

</div>

</Card>

{
showModal && (

<div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

<div className="bg-white rounded-3xl w-full max-w-lg p-8">

<h2 className="text-3xl font-bold mb-6">

{

selectedAmenity

?

"Edit Amenity"

:

"Add Amenity"

}

</h2>

<form

onSubmit={async(e)=>{

e.preventDefault();

try{

if(selectedAmenity){

await updateAmenity(

selectedAmenity._id,

formData

);

toast.success("Amenity Updated");

}

else{

await createAmenity(formData);

toast.success("Amenity Created");

}

setShowModal(false);

loadData();

}

catch(error){

console.log(error);

toast.error("Operation Failed");

}

}}

className="space-y-5"

>

<input

type="text"

placeholder="Amenity Name"

value={formData.name}

onChange={(e)=>

setFormData({

...formData,

name:e.target.value,

})

}

className="w-full border rounded-xl p-3"

required

/>

<select

value={formData.property}

onChange={(e)=>

setFormData({

...formData,

property:e.target.value,

})

}

className="w-full border rounded-xl p-3"

required

>

<option value="">

Select Property

</option>

{

properties.map((property)=>(

<option

key={property._id}

value={property._id}

>

{property.title}

</option>

))

}

</select>

<select

value={formData.availabilityStatus}

onChange={(e)=>

setFormData({

...formData,

availabilityStatus:

e.target.value==="true",

})

}

className="w-full border rounded-xl p-3"

>

<option value={true}>

Available

</option>

<option value={false}>

Unavailable

</option>

</select>

<div className="flex justify-end gap-3">

<Button

type="button"

variant="secondary"

onClick={()=>{

setShowModal(false);

}}

>

Cancel

</Button>

<Button type="submit">

{

selectedAmenity

?

"Update"

:

"Create"

}

</Button>

</div>

</form>

</div>

</div>
)}

</div>

);

}

