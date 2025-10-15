import Image from "next/image";
import Carousel from "../carousel-component/Carousel";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center m-20">Image Carousel Demo </h1>
      <Carousel autoScroll={false} />
    </div>
  );
}
