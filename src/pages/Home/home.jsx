import React, { useState } from 'react'
import Header from '../../components/Header/header'
import ExploreMenu from '../../components/ExploreMenu/exploremenu'
import FoodDisplay from '../../components/FoodDisplay/fooddisplay'
import AppDownload from '../../components/AppDownload/appdownload'
import './home.css'
const home = () => {
    const [category,setCategory] = useState("All")
  return (
    <div>
        <Header/>
        <ExploreMenu category={category} setCategory={setCategory}/>
        <FoodDisplay category={category}/>
        <AppDownload/>
    </div>
  )
}

export default home