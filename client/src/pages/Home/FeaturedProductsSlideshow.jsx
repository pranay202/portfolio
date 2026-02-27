import './featured3dComponents/mainFile.css'
import { v4 as uuidv4 } from "uuid";
import Card from "./featured3dComponents/Card";
import Carousel from "./featured3dComponents/Carousel";

export const FeaturedProductsSlideshow = () => {

  // const images = [
  //   "/assets/images/braclet.jpg",
  //   "/assets/images/bangle.jpg",
  //   "/assets/images/earring.jpg"
  // ];

  let cards = [
    {
      key: uuidv4(),
      content: (
        <Card imagen="/assets/Home/Featured_Product_Slider/img-1.webp"/>
      )
    },
    {
      key: uuidv4(),
      content: (
        <Card imagen="/assets/Home/Featured_Product_Slider/img-2.webp" />
      )
    },
    {
      key: uuidv4(),
      content: (
        <Card imagen="/assets/Home/Featured_Product_Slider/img-3.webp" />
      )
    },
    {
      key: uuidv4(),
      content: (
        <Card imagen="/assets/Home/Featured_Product_Slider/img-4.webp"/>
      )
    },
    {
      key: uuidv4(),
      content: (
        <Card imagen="/assets/Home/Featured_Product_Slider/img-5.webp" />
      )
    },
    {
      key: uuidv4(),
      content: (
        <Card imagen="/assets/Home/Featured_Product_Slider/img-6.webp" />
      )
    }
  ];

  return (
    <div className="highlists-bg flex justify-center md:px-0 px-8 bg-black ">
      <Carousel
        cards={cards}
        height="600px"
        width="70%"
        margin="0 50"
        offset={7}
        showArrows={false}
      />
    </div>
  );
}
