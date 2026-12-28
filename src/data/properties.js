import {images as i} from './company'
const make=(slug,title,location,type,categories,price,image,featured,specs)=>({slug,title,location,type,categories,price,image,featured,specs,
gallery:[image,i.house,i.pool],summary:'Demo listing for layout only. Not available for sale.',
description:'Replace with a confirmed description, title documents and inspection details.',
status:'Available',titleType:'[Title type]',survey:'[Survey status]',checked:'',paymentPlan:'Sample plan for demonstration only.',minDeposit:price*.2,maxMonths:12,
features:['[Key feature]','[Title document]'],amenities:['[Amenity]','[Amenity]']})
// price is in naira, as a number
export const properties=[
make('demo-family-residence','Demo family residence','Lagos (sample)','House',['Residential','Luxury Properties'],250000000,i.villa,true,{Bedrooms:4,Bathrooms:4}),
make('demo-office-building','Demo office building','Lagos (sample)','Office',['Commercial','Investment Opportunities'],600000000,i.tower,true,{Floors:4}),
make('demo-estate-plot','Demo estate plot','Ogun (sample)','Land',['Land','Investment Opportunities'],18000000,i.land,true,{Size:'500 sqm'})]
export const categories=['Residential','Commercial','Land','Luxury Properties','Investment Opportunities']
export const money=n=>'₦'+n.toLocaleString('en-NG')
