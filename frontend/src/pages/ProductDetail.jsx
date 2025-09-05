import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api.js';
export default function ProductDetail(){ const {id}=useParams(); const [p,setP]=useState(null); useEffect(()=>{API.get('/api/products/'+id).then(r=>setP(r.data)).catch(()=>{});},[id]); if(!p) return <div>Loading...</div>; return <div><h1>{p.title}</h1><p>${p.price}</p></div> }
