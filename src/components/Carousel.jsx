import React, {useEffect} from 'react'
import {useContext} from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { DataContext } from '../context/DataContext'
import SliderImport from "react-slick";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';
import Category from './Category';

const Slider = SliderImport.default || SliderImport;

const arrowBaseStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  background: "#f53347",
  color: "white",
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  cursor: "pointer",
};

const Carousel = () => {
    const { data, fetchAllProducts } = useContext(DataContext);
    useEffect(() => {
        fetchAllProducts();
    }, [])

  const SamplePrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div onClick={onClick} style={{ ...arrowBaseStyle, left: "10px" }}>
        <AiOutlineArrowLeft size={20} />
      </div>
    )
  }

  const SampleNextArrow = (props) => {
    const { onClick } = props;
    return (
      <div onClick={onClick} style={{ ...arrowBaseStyle, right: "10px" }}>
        <AiOutlineArrowRight size={20} />
      </div>
    )
  }

  var settings = {
    dots: false,
    autoplay: true,
    pauseOnHover:false,
    autoplaySpeed: 2000,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover:false
  };

  return (
    <div className="w-full overflow-hidden relative">
      <Slider {...settings}>
        {
          data?.slice(0, 7)?.map((item, index) => {
            return (
              <div key={index} className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
                <div className='flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center px-12 py-8 md:h-[600px] max-w-full h-max'>
                  <div className='flex flex-col gap-2 w-full md:w-1/2 max-w-[500px]'>
                    <h3 className='text-red-500 font-semibold font-sans text-sm'>
                      Powering Your World with the Best in Electronics
                    </h3>
                    <h1 className='text-2xl md:text-4xl font-bold uppercase line-clamp-3 text-white'>
                      {item.title}
                    </h1>
                    <p className='line-clamp-3 text-gray-400 pr-7'>
                      {item.description}
                    </p>
                    <button className='bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-6 rounded-md cursor-pointer mt-6 w-fit'>
                      Shop Now
                    </button>
                  </div>

                  <div className='w-full md:w-1/2 flex justify-center '>
                    <img
                      src={item.image}
                      alt={item.title}
                      className='rounded-full w-[220px] md:w-[350px] max-w-full bg-amber-50 h-auto hover:scale-105 transition-all shadow-2xl shadow-red-400'
                    />
                  </div>
                </div>
              </div>
            )
          })
        }
      </Slider>
      <Category/>
    </div>
  )
}

export default Carousel