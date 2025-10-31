//! DEVELOPED AND DESIGNED BY : HTTPS://GITHUB.COM/YOUNGHOSEIN

//---------import statics-----------
import React, { useState, useMemo, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import {
  FiSearch,
  FiPhone,
  FiInstagram,
  FiMessageCircle,
} from "react-icons/fi";
import breakfast1 from "./icons/breakfast1.svg";
import croissant from "./icons/croissant.svg";
import h_coffee from "./icons/h-coffee.svg";
import iced_coffee from "./icons/iced_coffee.svg";
import tea from "./icons/tea.svg";
import matcha from "./icons/matcha.svg";
import brewing from "./icons/brewing.svg";
import cocktail from "./icons/cocktail.svg";
import icy from "./icons/icy.svg";
import hot_drink from "./icons/hot-drink.svg";
import openSVG from "./icons/open.svg";
import closeSVG from "./icons/close.svg";
import logo1 from "./icons/logo3.svg";
import lmeal from "./icons/l-meal.svg";
import meal from "./icons/meal.svg";
import kebab from "./icons/kebab.svg";
import game from "./icons/game.svg";

//---------global styles-----------
const GlobalStyle = createGlobalStyle`
  @import url('https://cdn.fontcdn.ir/Font/Persian/Vazir/Vazir.css');
  * {
    box-sizing: border-box;
  }
  body {
    position: "relative";
    zIndex: 1;
    font-family: 'Vazir', Tahoma, sans-serif;
    margin: 0;
    background: #212121;
    direction: rtl;
    color: #1d1d1dff;
  }
  input, button {
    font-family: inherit;
  }
  ::-webkit-scrollbar {
    height: 8px;
    width: 8px;
  }
  ::-webkit-scrollbar-thumb {
    background: #5f5f5fff;
    border-radius: 4px;
  }
`;

//---------category dictionaries-----------
const categoriesData = [
  { 
    id: "game",
    title: "منو بازی",
    icon: <img src={game} alt="breakfast icon" width={40} />,
  },
  {
    id: "breakfast",
    title: "صبحانه و میان وعده",
    icon: <img src={breakfast1} alt="breakfast icon" width={40} />,
  },
  {
    id: "pastry",
    title: "شیرینی ها",
    icon: <img src={croissant} alt="bakery icon" width={40} />,
  },
  {
    id: "hot-espresso",
    title: "نوشیدنی گرم بر پایه اسپرسو",
    icon: <img src={h_coffee} alt="hot-bar icon" width={40} />,
  },
  {
    id: "iced-espresso",
    title: "نوشیدنی سرد بر پایه اسپرسو",
    icon: <img src={iced_coffee} alt="iced-bar icon" width={40} />,
  },
  {
    id: "tea",
    title: "چای و دمنوش",
    icon: <img src={tea} alt="tea icon" width={40} />,
  },
  {
    id: "drip-coffee",
    title: "قهوه های دمی",
    icon: <img src={brewing} alt="matcha icon" width={40} />,
  },
  {
    id: "iced-matcha",
    title: "آیس ماچا",
    icon: <img src={matcha} alt="matcha icon" width={40} />,
  },
  {
    id: "hot-drinks",
    title: "نوشیدنی گرم",
    icon: <img src={hot_drink} alt="hot-drink icon" width={40} />,
  },
  {
    id: "cold-drinks",
    title: "نوشیدنی سرد",
    icon: <img src={cocktail} alt="cocktail icon" width={40} />,
  },
  {
    id: "icy",
    title: "شیک و اسموتی",
    icon: <img src={icy} alt="ice-cream icon" width={40} />,
  },
  {
    id: "l-meal",
    title: "پیش غذا",
    icon: <img src={lmeal} alt="light meal icon" width={40} />,
  },
  {
    id: "meal",
    title: "غذای اصلی",
    icon: <img src={meal} alt="meal icon" width={40} />,
  },
  {
    id: "kebab",
    title: "کباب",
    icon: <img src={kebab} alt="kebab icon" width={50} />,
  },
];

//---------products dictionary-----------
const productsData = {
  game: [
    {
      id: 1,
      title: "بیلیارد",
      desc: "محاسبه هزینه در واحد ساعت می باشد",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/avocado-toast.jpg",
    },
    {
      id: 2,
      title: "پلی استیشن",
      desc: "محاسبه هزینه در واحد ساعت می باشد",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/avocado-toast.jpg",
    },
    {
      id: 3,
      title: "پینگ پنگ",
      desc: "محاسبه هزینه در واحد ساعت می باشد",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/avocado-toast.jpg",
    },
    {
      id: 4,
      title: "شب های مافیا",
      desc: "محاسبه هزینه در واحد هر دِک می باشد",
      price: "۴۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/avocado-toast.jpg",
    },
    {
      id: 5,
      title: "برد گیم",
      desc: "تخته ، منچ ، سنگ ، دبرنا ، پرونده قتل",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/avocado-toast.jpg",
    },
    {
      id: 6,
      title: "فوتبال دستی",
      desc: "محاسبه هزینه در واحد ساعت می باشد",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/avocado-toast.jpg",
    },
  ],
  breakfast: [
    {
      id: 1,
      title: "املت",
      desc: "",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 2,
      title: "خوراک لوبیا",
      desc: "",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 3,
      title: "بشقاب ایرانی",
      desc: "نیمرو، دورچین",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 4,
      title: "بشقاب انگلیسی",
      desc: "تخم مرغ، لوبیا، هات داگ، ژامبون، سیب زمینی، نان تست، دورچین",
      price: "۳۳۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 5,
      title: "املت بیکن و سبزیجات",
      desc: "",
      price: "۲۰۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
  ],
  pastry: [
    {
      id: 4,
      title: "کیک روز",
      desc: "",
      price: "۸۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 6,
      title: "کیک بستنی",
      desc: "",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 9,
      title: "وافل  شکلات",
      desc: "وافل ساده همراه با کرم شکلات و دورچین",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 8,
      title: "وافل نوتلا",
      desc: "وافل ساده همراه با نوتلا، میوه و بستنی",
      price: "۲۸۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 9,
      title: "وافل کره بادام زمینی",
      desc: "وافل ساده همراه با کره بادام زمینی و میوه",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
  ],
  "hot-espresso": [
    {
      id: 1,
      title: "اسپرسو",
      desc:/* (
        <>
          از برند{" "}
          <a
            href=""https://onandonroastery.com/product/blend-80-arabica-1kg/""
            target="_blank"
            rel="noopener noreferrer"
          >
            آن‌اند‌آن
          </a>
        </>
      )*/"",
      price: "۸۰,۰۰۰ تومان",
      img: " ",
    },
    {
      id: 2,
      title: "آمریکانو",
      desc: "اسپرسو همراه با آب داغ",
      price: "۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 3,
      title: "اسپرسو ماکیاتو",
      desc: "اسپرسو همراه با یک لکه فوم شیر",
      price: "۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 4,
      title: "کورتادو",
      desc: "اسپرسو همراه با ۶۰ سی سی شیر گرم شده",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 5,
      title: "راف کافی",
      desc: "راستش من فقط یه برنامه نویس سادم، نمیدونم ترکیباتش چیه :)",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 6,
      title: "کاپوچینو",
      desc: "اسپرسو همراه با ۱۵۰ سی سی شیر گرم شده",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 7,
      title: "لاته",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 8,
      title: "موکا",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و سیروپ شکلات",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 9,
      title: "لاته کارامل",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و سیروپ کارامل",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 10,
      title: "لاته کوکونات",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و سیروپ نارگیل",
      price: "۱۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 11,
      title: "لاته لوتوس",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و کرم لوتوس",
      price: "۱۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 12,
      title: "لاته بادام زمینی",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و کره بادام زمینی",
      price: "۱۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 13,
      title: "لاته نوتلا",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و نوتلا",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 14,
      title: "ماچا اسپرسو",
      desc: "اسپرسو همراه با ماچا دم آوری شده",
      price: "۲۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 15,
      title: "ماچا موکا",
      desc: "اسپرسو همراه با ۲۲۰ سی سی شیر گرم شده و شکلات و ماچا دم آوری شده",
      price: "۲۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
  ],
  "iced-espresso": [
    {
      id: 1,
      title: "آیس اسپرسو",
      desc: "",
      price: "۸۵,۰۰۰ تومان",
      img: " ",
    },
    {
      id: 2,
      title: "آیس آمریکانو",
      desc: "اسپرسو همراه با آب سرد و یخ",
      price: "۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 3,
      title: "آفوگاتو",
      desc: "اسپرسو همراه با بستنی وانیل",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 4,
      title: "فراپاچینو",
      desc: "اسپرسو همراه با یخ و شیر و کارامل و خامه",
      price: "۱۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 5,
      title: "آفوگاتو بری",
      desc: "اسپرسو همراه با بستنی وانیل و توت فرنگی",
      price: "۱۶۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 6,
      title: "آفوگاتو ایتالیانو",
      desc: "اسپرسو همراه با بستنی و نوتلا و پسته",
      price: "۲۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 7,
      title: "اورنج اسپرسو",
      desc: "اسپرسو همراه با یخ و اب پرتقال",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 8,
      title: "آیس لاته",
      desc: "اسپرسو همراه با شیر سرد و یخ",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 9,
      title: " آیس موکا",
      desc: "اسپرسو همراه با شیر سرد و سیروپ شکلات",
      price: "۱۶۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 10,
      title: "آیس لاته کارامل",
      desc: "اسپرسو همراه با شیر سرد و سیروپ کارامل",
      price: "۱۶۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 11,
      title: "آیس لاته کوکونات",
      desc: "اسپرسو همراه با شیر سرد و سیروپ نارگیل",
      price: "۱۶۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 12,
      title: "آیس لاته لوتوس",
      desc: "اسپرسو همراه با شیر سرد و کرم لوتوس",
      price: "۱۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
    {
      id: 13,
      title: "آیس لاته بستنی",
      desc: "اسپرسو همراه با شیر سرد و بستنی",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=No_Image",
    },
  ],
  tea: [
    {
      id: 1,
      title: "چای سیاه گیلان",
      desc: "چای معطر لاهیجان",
      price: "۴۵,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "چای زعفران",
      desc: "چای معطر لاهیجان همراه با زعفران سرد دم",
      price: "۷۵,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "چای انگلیسی",
      desc: "چای معطر لاهیجان همراه با عسل و شیر گرم شده",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "چای ترش",
      desc: "",
      price: "۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "چای سبز",
      desc: "",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "دمنوش مهر",
      desc: "آبجوش، گل گاوزبان، بابونه، عسل",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "دمنوش سوپرنوش",
      desc: "چای ترش، زنجبیل",
      price: "۱۱۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 8,
      title: "دمنوش دلربا",
      desc: "آبجوش، هل، بهارنارنج، زعفران",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 9,
      title: "دمنوش میهن",
      desc: "آبجوش، اسطوخودوس، گل گاوزبان",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 10,
      title: "دمنوش بابونه لیمو",
      desc: "آبجوش، بابونه، لیمو ترش، عسل",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 11,
      title: " دمنوش سیب دارچین",
      desc: "آبجوش، سیب، دارچین، عسل",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 12,
      title: "دمنوش زنجبیل",
      desc: "آبجوش، زنجبیل، آبجوش، لیمو ترش، عسل",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 13,
      title: "دمنوش ضداسترس",
      desc: "آبجوش، گل محمدی، بهار، لیمو",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 14,
      title: "دمنوش نعناع شیرین",
      desc: "آبجوش، نعنا تازه، نبات",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 15,
      title: "دمنوش به لیمو",
      desc: "",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
  "drip-coffee": [
    {
      id: 1,
      title: "قهوه ترک",
      desc: "",
      price: "۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "وی ۶۰",
      desc: "",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "سایفون",
      desc: "",
      price: "۲۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "قهوه یونانی",
      desc: "قهوه ترک همراه با ۱۸۰ سی سی شیر گرم شده",
      price: "۲۱۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "کمکس",
      desc: "",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "فرنچ پرس",
      desc: "",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "کلد برو",
      desc: "قهوه سرد دم",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
  "iced-matcha": [
    {
      id: 1,
      title: "آیس ماچا لاته",
      desc: "ماچا همراه با شیر سرد و یخ",
      price: "۱۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "آیس ماچا اسپرسو فیوژن",
      desc: "آیس ماچا لاته همراه با اسپرسو",
      price: "۱۹۵,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "آیس بری ماچا لاته",
      desc: "آیس ماچا لاته همراه با توت فرنگی و شاتوت مادل شده",
      price: "۲۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "آیس کوکو ماچا لاته",
      desc: "آیس ماچا لاته همراه با شیر نارگیل",
      price: "۲۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
  "hot-drinks": [
    {
      id: 1,
      title: "هات چاکلت",
      desc: "",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "چای کرک",
      desc: "",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "ماچا",
      desc: "",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "ماچا فندق",
      desc: "",
      price: "۱۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "ماسالا",
      desc: "",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "شیر عسل دارچین",
      desc: "",
      price: "۱۲۵,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "هات چاکلت فندق",
      desc: "",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 8,
      title: "هات لوتوس",
      desc: "",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },

  ],
  "cold-drinks": [
    {
      id: 1,
      title: "لیموناد",
      desc: "عصاره لیمو همراه با سیروپ شکر و سودا",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 2,
      title: "لیموناد بری",
      desc: "عصاره لیمو همراه با سیروپ شکر، توت فرنگی و سودا",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 3,
      title: "موهیتو",
      desc: "عصاره لیمو همراه با سیروپ شکر، نعنا و سودا",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 4,
      title: "موهیتو اقیانوسی",
      desc: "عصاره لیمو همراه با سیروپ شکر، نعنا، بلو کارسائو و سودا",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 5,
      title: "کوکونات موهیتو",
      desc: "عصاره لیمو همراه با سیروپ شکر، نعنا، سیر نارگیل و سودا",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 6,
      title: "چیلی منگو",
      desc: "انبه، پرتقال، فلفل، سودا",
      price: "۲۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 7,
      title: "آیس تی",
      desc: "چای سرد دم، سیروپ رز، بهارنارنج و سودا",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 8,
      title: "ماکتیل بهشتی",
      desc: "بهارنارنج ، زعفران، تخم شربتی، خاکشیر",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
    {
      id: 9,
      title: "شربت بهار",
      desc: "",
      price: "۱۱۰,۰۰۰ تومان",
      img: "https://cdn.sallocoffee.com/cheese-bacon-toast.jpg",
    },
  ],
  icy: [
    {
      id: 1,
      title: "اسموتی هندوانه",
      desc: "",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "اسموتی طالبی",
      desc: "",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "اسموتی موز انبه",
      desc: "",
      price: "۲۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "اسموتی موز آناناس",
      desc: "",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "اسموتی موز طالبی",
      desc: "",
      price: "۱۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "شیک وانیل",
      desc: "",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "شیک شکلات",
      desc: "",
      price: "۱۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 8,
      title: "شیک نوتلا",
      desc: "",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 9,
      title: "شیک لوتوس",
      desc: "",
      price: "۲۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 10,
      title: "شیک ماچا",
      desc: "",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 11,
      title: "شیک موز شکلات",
      desc: "",
      price: "۱۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 12,
      title: "شیک اسپرسو",
      desc: "",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 13,
      title: "شیک توت فرنکی",
      desc: "",
      price: "۱۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 14,
      title: "شیک بادام زمینی",
      desc: "بستنی وانیل همراه با شکلات و فندق",
      price: "۲۲۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
  "l-meal": [
    {
      id: 1,
      title: "اسنک ژامبون",
      desc: "",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "اسنک میت روم",
      desc: "",
      price: "۲۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "اسنک مرغ و قارچ",
      desc: "",
      price: "۲۴۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "سیب ساده",
      desc: "",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "سیب آلفردو",
      desc: "",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "سیب دیپ",
      desc: "",
      price: "۲۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "سیب چیکن",
      desc: "",
      price: "۲۶۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 8,
      title: "سیب قارچ و پنیر",
      desc: "",
      price: "۲۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 9,
      title: "بیکن فرایز",
      desc: "",
      price: "۲۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 10,
      title: "سالاد سزار",
      desc: "",
      price: "۲۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 11,
      title: "سزار بیکن",
      desc: "سالاد سزار همراه با بیکن",
      price: "۳۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
  meal: [
    {
      id: 1,
      title: "پنینی چیکن هانی",
      desc: "مرغ، فارچ، سس عسل، دورچین",
      price: "۲۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "پنینی مرغ",
      desc: "",
      price: "۲۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "بشقاب گریل",
      desc: "مرغ گریل، سس قارچ، سیب زمینی، دورچین",
      price: "۳۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "بشقاب تیم",
      desc: "مرغ گریل، هات داگ، سس قارچ، چدار، سیب زمینی، دورچین",
      price: "۴۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "بشقاب رژیمی",
      desc: "فیله، هویچ، کدو، تخم مرغ، قارچ گریل، دورچین",
      price: "۲۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "برگر کلاسیک",
      desc: "",
      price: "۲۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "چیز برگر",
      desc: "",
      price: "۳۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 8,
      title: "ماشروم برگر",
      desc: "",
      price: "۳۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 9,
      title: "پاستا آلفردو",
      desc: "پاستا، سس آلفردو، مرغ گریل",
      price: "۲۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 10,
      title: "پاستا مارینارا",
      desc: "پاستا، سس مارینارا، مرغ گریل",
      price: "۳۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
  kebab: [
    {
      id: 1,
      title: "کوبیده",
      desc: "",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 2,
      title: "چنجه",
      desc: "",
      price: "۱۸۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 3,
      title: "چلو کباب زعفرانی",
      desc: "",
      price: "۱۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 4,
      title: "جوجه سبزیجات",
      desc: "",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 5,
      title: "جوجه لاری",
      desc: "",
      price: "۱۳۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 6,
      title: "جگر دنبه",
      desc: "",
      price: "۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 7,
      title: "بال و کتف میکس",
      desc: "",
      price: "۱۳۵,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 8,
      title: "قارچ",
      desc: "",
      price: "۷۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 9,
      title: "گوجه",
      desc: "",
      price: "۲۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 10,
      title: "جگر",
      desc: "",
      price: "۹۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 11,
      title: "دمبه",
      desc: "",
      price: "۵۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
    {
      id: 12,
      title: "کوبیده مرغ",
      desc: "",
      price: "۱۰۰,۰۰۰ تومان",
      img: "https://via.placeholder.com/120x120?text=Saffron_Tea",
    },
  ],
};

//---------component styles-----------
const Container = styled.div`
  max-width: 1250px;
  margin: auto;
  padding: 0 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

//---------header styles-----------
const Header = styled.header`
  .card {
    margin-top: 15px;
    margin-bottom: 15px;
    border-radius: 5px 5px 5px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #0f0f0fff;
    padding: 35px 25px;
    position: relative;
    color: #383838ff;
    transition: 0.5s;
    background: #00000019;
    box-shadow: 0px 50px 100px -20px, rgba(5, 5, 5, 0.44) 0px 30px 60px -30px,
      rgba(0, 0, 0, 0.35) 0px -2px 6px 0px inset;
    z-index: 0;
    overflow: hidden;
  }

  .card__content {
    background: linear-gradient(rgba(0, 0, 0, 0.36), rgba(0, 0, 0, 0.1));
    z-index: -1;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    position: absolute;
    width: 100%;
    box-shadow: "5px 5px 10px #000000ff, -5px -5px 10px #000000ff";
    transition: 0.5s;
  }

  .blob {
    position: absolute;
    z-index: -1;
    border-radius: 50%;
    width: 170px;
    height: 170px;
    filter: blur(15px);
    opacity: 0.6;
  }

  .blob-1 {
    left: -65px;
    top: -45px;
    background: #616161ff;
    background: -webkit-linear-gradient(
      to bottom,
      #4e4e4eff,
      #727272ff,
      #1a1a1aff
    );
    background: linear-gradient(to bottom, #808080ff, #161616ff, #535353ff);
    transform: rotate(12deg);
  }

  .blob-2 {
    left: -30px;
    top: 120px;
    background: #5e5e5eff;
    background: -webkit-linear-gradient(to bottom, #202020ff, #5e5e5eff);
    background: linear-gradient(to bottom, #505050ff, #080808ff);
    transform: rotate(20deg);
  }

  .blob-3 {
    right: -60px;
    bottom: -10px;
    background: #646464ff;
    background: -webkit-linear-gradient(to bottom, #6e6e6eff, #575757ff);
    background: linear-gradient(to bottom, #252525ff, #414141ff);
    transform: rotate(-10deg);
  }

  .blob-4 {
    right: -70px;
    top: 20px;
    background: #b6b6b6ff;
    background: -webkit-linear-gradient(
      to bottom right,
      #aaaaaaff,
      #8a8a8aff,
      #6b6b6bff
    );
    background: linear-gradient(
      to bottom right,
      #6b6b6bff,
      #070707ff,
      #868686ff
    );
    transform: rotate(-25deg);
  }

  .del {
    position: relative;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .del div {
    display: flex;
    z-index: 1;
  }

  .status {
    margin-right: -100%;
    margin-top: -50%;
    color: #111;
    padding: 10px;
    display: flex;
    align-items: center;
    font-weight: 600;
    font-size: 14px;
    color: #444;
  }
  .logo1 {
    margin-top: -35px;
    margin-bottom: -20px;
  }
  .search {
    display: flex;
    align-items: center;
    background: #000000ff;
    border-radius: 30px;
    padding: 15px 25px;
    svg {
      margin-right: 10px;
    }
  }
  .search input {
    width: 100%;
    padding: 0 20px;
    border: none;
    outline: none;
    font-size: 14px;
    color: #404040;
  }

  @media (max-width: 768px) {
    padding: 10px 5px;
    .status {
      font-size: 12px;
    }
    .del div {
      padding-bottom: 20px;
      padding-right: 20px;
    }
    img.logo {
      width: 90px;
      height: 30px;
    }
  }
`;

const SearchBar = styled.div`
  margin: 15px 0 30px 0;
  max-width: 1200px;
  position: relative;
  display: flex;
  border-radius: 1rem;
  background: linear-gradient(173deg, #272727ff 0%rgba (24, 24, 24, 1) 1a 100%);
  box-shadow: 1px 1px 2px #0f0f0fff, -1px -1px 4px #464646ff;

  input {
    width: 100%;
    border-radius: 14px;
    font-size: 12px;
    font-family: "Vazir", Tahoma, sans-serif;

    outline: none;
    padding: 1em;
    background: #292929ff;
    color: #cfcfcfff;
    box-shadow: inset 5px 5px 10px #131313ff, inset -5px -5px 10px #494949ff,
      0px 0px 100px rgba(0, 0, 0, 0), 0px 0px 100px rgba(255, 0, 0, 0);
    border: 1px solid transparent;
    transition: all 0.2s ease-in-out;

    &:focus {
      background-color: #2b2b2bff;
      transform: scale(1.01);
      box-shadow: 13px 13px 100px #161616ff, -13px -13px 100px #1a1a1aff;
      color: #ffffffff;
      font-weight: 300px;

      outline: none;
      box-shadow: inset 10px 10px 10px rgba(19, 19, 19, 0.5),
        inset 10px 10px 10px rgba(36, 36, 36, 0.5),
        0px 0px 100px rgba(248, 248, 248, 0.18),
        0px 0px 100px rgba(212, 212, 212, 0.1);
    }
  }

  svg {
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: #a7a7a7ff;
    font-size: 20px;
    transition: 300ms ease-in-out;
  }
`;

const CategoryScroll = styled.div`
  display: flex;
  overflow-x: auto;
  padding: 10px 0;
  gap: 14px;

  /*Hide scrollbar 
  scrollbar-width: none;
  -ms-overflow-style: none;*/

  &::-webkit-scrollbar {
    display: none;
  }
`;

const CategoryItem = styled.button`
  /*
  user-select: none;

  transition: 400ms ease-in-out;*/

  padding: 14px 14px 12px 10px;
  margin-right: 9px;
  margin-left: -8px;
  min-width: 78px;
  min-height: 155px;
  font-weight: 600;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  cursor: pointer;
  color: ${(props) => (props.selected ? "#dfdfdfff" : "#ebebebff")};
  cursor: pointer;
  padding: 12px 18px;
  border: ${(props) => (props.selected ? "1px solid #0000007e" : "#1d1d1dff")};
  display: inline-block;
  overflow: hidden;
  background: #292929ff;
  background: ${(props) =>
    props.selected
      ? "radial-gradient(circle at bottom,rgba(19, 19, 19, 0.5) 20%,rgba(110, 110, 110, 0.5) 70%,#212121 95%)"
      : "#292929ff"};
  box-shadow: ${(props) =>
    props.selected
      ? "inset 1px 2px 1px rgba(255, 255, 255, 0.16),inset -1px -2px 1px rgba(0, 0, 0, 1);"
      : "inset 6px 6px 10px #161616ff,inset -6px -6px 10px rgba(95, 95, 95, 0.3),2px 2px 10px rgba(0, 0, 0, 0.3),-2px -2px 10px rgba(66, 66, 66, 0.5);"};
  transition: box-shadow 0.3s ease, transform 400ms ease-in-out;
  border-radius: 75px 10px 45px 25px;

  &:hover {
    transform: scale(1.1);
    svg {
      color: #ffffffff;
    }
  }
  svg {
    font-size: 20px;
    color: ${(props) => (props.selected ? "#ffffffff" : "#bebebeff")};
  }

  @media (max-width: 768px) {
    padding: 19px 14px 10px 10px;
    margin-right: 9px;
    margin-left: -8px;
    min-width: 78px;
    min-height: 135px;
    font-weight: 600;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 11.5px;

    svg {
      font-size: 20px;
    }
  }
`;

const CategoryTitle = styled.h2`
  font-weight: 900;
  margin: 32px 0 20px 0;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 15px;
  color: #cfcfcfff;

  svg {
    color: #cfcfcfff;
  }
`;

const ProductListGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 50px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProductCard = styled.article`
  --bg: #1a1a1aff;
  --contrast: #202020ff;
  --grey: #000000ff;
  border-radius: 18px;
  box-shadow: rgba(87, 87, 87, 0.25) 0px 50px 100px -20px,
    rgba(48, 48, 48, 0.3) 0px 30px 60px -30px,
    rgba(0, 0, 0, 0.35) 0px -2px 6px 0px inset;
  display: grid;
  gap: 36px;
  align-items: center;
  position: relative;
  padding: 9px;
  background-color: var(--bg);
  border-radius: 35px;

  .card-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: 25px;
    background: repeating-conic-gradient(
        var(--bg) 0.0000001%,
        var(--grey) 0.000104%
      )
      60% 60%/600% 600%;
    filter: opacity(10%) contrast(105%);
  }

  .card-inner {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    justify-content: center;
    overflow: hidden;
    background-color: var(--contrast);
    border-radius: 30px;
    direction: rtl;
  }

  img {
    width: 130px;
    height: 130px;
    object-fit: cover;
    border-radius: 24px;
    user-select: none;
    margin: 10px;
    background-color: #1d1d1dff;
    text-align: center;
    box-shadow: inset 10px 10px 10px rgba(0, 0, 0, 0.5),
      inset 10px 10px 10px rgba(37, 37, 37, 0.5),
      inset 1px 2px 1px rgba(255, 255, 255, 0.16),
      inset -1px -2px 1px rgba(255, 255, 255, 0.13);
    //border: 1px solid #41414188;
    transition: 0.5s;
  }

  .content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-right: 16px;
    margin-top: 16px;

    h3 {
      margin-top: 2;
      font-weight: 700;
      font-size: 16px;
      color: #ecececff;
      line-height: 1.1;
    }
    p.desc {
      margin-bottom: 2;
      color: #c2c2c2ff;
      font-size: 12px;
      line-height: 1.8;
      min-height: auto;
      overflow-wrap: break-word;

      a {
        text-decoration: none;
        font-weight: bold;
        color: #ecececff;
      }
    }
    p.price {
      margin-top: 10px;
      font-weight: 700;
      color: #ffffffff;
      font-size: 16px;
      align-self: flex-start;
    }
  }

  @media (max-width: 768px) {
    img {
      width: 130px;
      height: 130px;
      border-radius: 20px;
    }

    .content p.desc {
      min-height: auto;
    }

    .content {
      margin-left: 10px;
    }
  }
`;

const FooterWrapper = styled.footer`
  .card {
    position: relative;
    border-radius: 20px 110px 0 0;
    overflow: hidden;
  }

  .card__content {
    background: linear-gradient(rgba(19, 19, 19, 0.3), rgba(15, 15, 15, 0.63));
    z-index: 3; !important
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
  }

  .blob {
    position: absolute;
    border-radius: 50%;
    width: 250px;
    height: 250px;
    filter: blur(15px);
    opacity: 0.5;
  }

  .blob-1 {
    left: -65px;
    top: -45px;
    background: #5a5a5aff;
    background: -webkit-linear-gradient(to bottom, #9c9c9cff, #222222ff, #969696ff);
    background: linear-gradient(to bottom, #0c0c0cff, #8d8d8dff, #161616ff);
    transform: rotate(12deg);
  }

  .blob-2 {
    left: -30px;
    top: 120px;
    background: #c4c4c4ff;
    background: -webkit-linear-gradient(to bottom, #222222ff, #919191ff);
    background: linear-gradient(to bottom, #7e7e7eff, #0c0c0cff);
    transform: rotate(20deg);
  }

  .blob-3 {
    right: -60px;
    bottom: -10px;
    background: #666666ff;
    background: -webkit-linear-gradient(to bottom, #000000ff, #000000ff);
    background: linear-gradient(to bottom, #8b8b8bff, #111111ff);
    transform: rotate(-10deg);
  }

  .blob-4 {
    right: -70px;
    top: 20px;
    background: #a1a1a1ff;
    background: -webkit-linear-gradient(to bottom right, #0e0e0eff, #818181ff, #000000ff);
    background: linear-gradient(to bottom right, #5f5f5fff, #000000ff, #252525ff);
    transform: rotate(-25deg);
  }

  .footer{
    background: #1d1d1dff;
    border-radius: 30px 0 0 30px;
    padding: 40px 30px 30px 30px;
    color: #1d1d1dff;
    direction: rtl;
    display: flex;
    justify-content: space-between;
    font-size: 14px;

    @media (max-width: 768px) {
      flex-direction: column;
      border-radius: 20px 90px 0 0;
      padding: 20px 20px 24px 20px;
  
      .info-left {
        max-width: 100%;
        margin-bottom: 35px;
        text-align: center;
  
        .address {
          justify-content: center;
        }
      }
  
      .info-right {
        justify-content: center;
      }
    }
  }

  .info-left {
    max-width: 380px;
    z-index:3;


    .logo2 {
      margin-top:-10px;
      margin-bottom:-20px;
    }

    h2 {
      color: #e0e0e0ff;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .address {
      opacity: 0.9;
      margin: 8px 0 30px 0;
      font-size: 11px;
      display: flex;
      gap: 5px;
      align-items: center;
      color: #dadadaff;

      svg {
        margin-left: 4px;
        min-width: 12px;
        min-height: 12px;
        stroke: currentColor;
      }
    }

    .rights {
      margin: 0;
      font-size: 12px;
      opacity: 0.5;
      user-select: none;
      color: #b9b9b9ff;
      font-weight:400;
    
        a {
          color: #ffffffff;
          text-decoration: none;
        }
      }
    
  }

  .info-right {
    display: flex;
    gap: 25px;
    align-items: center;
    z-index:3;

    .phone-box {
      background: #0000004d;
      border-radius: 18px;
      color: white;
      padding: 15px;
      margin-bottom: 15px;
      cursor: default;
      font-weight: 600;
      font-size: 15px;
      display: flex;
      align-items: center;
      gap: 10px;
      user-select: text;
      transition: 300ms ease-in-out;
      text-decoration: none;


      svg {
        font-size: 22px;
      }

      &:hover {
        transform: scale(1.1);
        background: #dbdbdba6;
        color: #000000ff;
      }
      
    }

    nav.social {
      display: flex;
      gap: 24px;
      z-index:3;


      a {
        color: #ffffffb0;
        font-size: 28px;
        transition: 200ms ease-in-out;
      }

      a:hover {
        transform: scale(1.3);
      }
      
      .insta:hover {
        color: #ff2277ff;
      }

      .whatsup:hover {
        color: #44ff1fff;
      }
    }
  }
`;

// ----------- Components ------------ //

function CategorySelect({ categories, selected, setSelected }) {
  return (
    <CategoryScroll role="tablist" aria-label="دسته بندی محصولات">
      {categories.map((cat) => (
        <CategoryItem
          key={cat.id}
          selected={selected === cat.id}
          onClick={() => setSelected(cat.id)}
          role="tab"
          aria-selected={selected === cat.id}
          aria-label={cat.title}
          tabIndex="0"
        >
          {cat.icon}
          <span>{cat.title}</span>
        </CategoryItem>
      ))}
    </CategoryScroll>
  );
}

function ProductCardComp({ product }) {
  return (
    <ProductCard
      role="listitem"
      tabIndex="0"
      aria-label={`محصول ${product.title}`}
    >
      <div class="card-overlay"></div>
      <div class="card-inner">
        <div className="content">
          <h3>{product.title}</h3>
          <p className="desc">{product.desc}</p>
          <p className="price">{product.price}</p>
        </div>
        <img
          src={product.img}
          alt={product.title}
          loading="lazy"
          width={100}
          height={100}
          decoding="async"
          onError={(e) =>
            (e.target.src = "https://via.placeholder.com/120x120?text=No+Image")
          }
        />
      </div>
    </ProductCard>
  );
}

//  --------- Main Component --------

export default function TeamCafeMenu() {
  const [selectedCategory, setSelectedCategory] = useState(
    categoriesData[0].id
  );
  const [searchValue, setSearchValue] = useState("");

  const filteredProducts = useMemo(() => {
    if (!productsData[selectedCategory]) return [];
    if (!searchValue.trim()) return productsData[selectedCategory];

    return productsData[selectedCategory].filter(
      (p) =>
        p.title.includes(searchValue) ||
        (p.desc && p.desc.includes(searchValue))
    );
  }, [selectedCategory, searchValue]);

  const [isLightOn, setIsLightOn] = useState(false);
  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hour = now.getHours();
      setIsLightOn(hour >= 9 && hour < 24);
    };
    checkTime();

    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <GlobalStyle />
      <Container>
        {/* Header */}
        <Header>
          <div class="card">
            <div class="card__content"></div>
            <div class="blob blob-1"></div>
            <div class="blob blob-2"></div>
            <div class="blob blob-3"></div>
            <div class="blob blob-4"></div>
            <div class="del">
              <div
                className="status"
                id="status"
                aria-live="polite"
                aria-atomic="true"
              >
                <img
                  src={isLightOn ? openSVG : closeSVG}
                  alt="status"
                  width={59}
                />
              </div>
            </div>
            <img
              src={logo1}
              alt="Team Cafe Logo"
              className="logo1"
              draggable={false}
              width={100}
              height={100}
            />
          </div>
        </Header>

        {/* Search */}
        <SearchBar role="search" aria-label="جستجو در کافه تیم ">
          <input
            type="search"
            placeholder="جستجو در کافه تیم ..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="جستجو در کافه تیم "
          />
          <FiSearch aria-hidden="true" />
        </SearchBar>

        {/* Category selection */}
        <CategorySelect
          categories={categoriesData}
          selected={selectedCategory}
          setSelected={setSelectedCategory}
        />

        {/* Category title */}
        <CategoryTitle role="heading" aria-level={2}>
          {categoriesData.find((cat) => cat.id === selectedCategory)?.icon}
          {categoriesData.find((cat) => cat.id === selectedCategory)?.title}
        </CategoryTitle>

        {/* Products */}
        <ProductListGrid role="list" aria-label="لیست محصولات">
          {filteredProducts.length === 0 && (
            <p
              role="alert"
              style={{
                textAlign: "center",
                padding: "60px",
                width: "100%",
                fontSize: "16px",
                color: "#666",
              }}
            >
              بزودی :)
            </p>
          )}
          {filteredProducts.map((product) => (
            <ProductCardComp key={product.id} product={product} />
          ))}
        </ProductListGrid>

        {/* Footer */}
        <FooterWrapper role="contentinfo" aria-label="فوتر سایت  کافه تیم">
          <div class="card">
            <div class="card__content"></div>
            <div class="blob blob-1"></div>
            <div class="blob blob-2"></div>
            <div class="blob blob-3"></div>
            <div class="blob blob-4"></div>
            <div className="footer">
              <div className="info-left">
                <img
                  src={logo1}
                  alt="Team Cafe Logo"
                  className="logo2"
                  draggable={false}
                  width={80}
                  height={80}
                />
                <p className="address" aria-label="آدرس کافه">
                  بابل، بلوار کشاورز، جنب مجتمع فرهنگی غدیر، کافه تیم{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </p>
                <p className="rights">© تمامی حقوق برای کافه تیم محفوظ است.</p>
                <p className="rights">
                  طراحی و توسعه توسط{" "}
                  <a
                    href="https://github.com/younghosein"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    حسین محمدپور
                  </a>
                </p>
              </div>
              <div className="info-right">
                <a
                  className="phone-box"
                  aria-label="شماره تماس کافه"
                  href="sms:+989126600746"
                  rel="noopener noreferrer"
                >
                  <FiPhone aria-hidden="true" />
                  ۰۹۱۲۶۶۰۰۷۴۶
                </a>
                <nav className="social" aria-label="شبکه های اجتماعی کافه">
                  <a
                    className="insta"
                    href="https://instagram.com/caafe.team"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="اینستاگرام کافه تیم"
                  >
                    <FiInstagram />
                  </a>
                  <a
                    className="whatsup"
                    href="https://wa.me/+989126600746"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="واتساپ کافه تیم"
                  >
                    <FiMessageCircle />
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </FooterWrapper>
      </Container>
    </>
  );
}
