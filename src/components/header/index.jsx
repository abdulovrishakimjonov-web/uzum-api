import React from 'react'
import { Link } from 'react-router-dom'
import location from '../../assets/svg/location.svg'
import dropdawun from '../../assets/svg/dropdawun.svg'
import FlagRu from '../../assets/img/FlagRu.png'
import logo from '../../assets/img/logo.png'
import buton from '../../assets/svg/buton.svg'
import search from '../../assets/svg/search.svg'
import start from '../../assets/img/start.png'
import kurtka from '../../assets/img/kurtka.png'
import gitara from '../../assets/img/gitara.png'
import phone from '../../assets/img/phone.png'

const Header = () => {
  return (
    <header className=''>
     <div className='bg-[#F0F2F5]'>
        <div className='max-w-[1240px] m-auto '>
        <div className='flex items-center justify-between py-2 '>
            <div className='flex gap-5'>
            <div className='flex items-center gap-1'><img src={location} alt="" /><p className='text-[14px] flex gap-1 text-[#000000]'>Ташкент<img src={dropdawun} alt="" /></p></div>
            <p className='text-[14px] text-[#000000]'>Пункты выдачи</p>
            </div>
            <div className='flex items-center gap-4'>
                <a className='text-[14px] text-[#7F4DFF]' href="">Стать продавцом</a>
                <div className='w-1 h-4 bg-gray-300'></div>
                <a className='text-[14px] text-[#7F4DFF]' href="">Открыть пункт выдачи</a>
                <p className='text-[14px] text-[#4D4F59]'>Вопрос-ответ</p>
                <p className='text-[14px] text-[#4D4F59]'>Мои заказы</p>
                <a className='flex items-center gap-2' href=""><img src={FlagRu} alt="" />Русский</a>
            </div>
        </div>
     </div>
     </div>
     {/* 2 header */}
     <div className='max-w-[1240px] m-auto py-4'>
        <div className='flex items-center justify-between'>
            <div>
                <img src={logo} alt="" />
            </div>
            <div className='flex items-center gap-5'>
                
                <from className='flex gap-2'>
                    <button className='text-[14px] text-[#7F4DFF] w-[120px] p-2.5 bg-[#E5E5FF] rounded-sm flex items-center justify-center gap-1 hover:bg-purple-600 hover:text-white transition-all'><img src={buton} alt="" />Каталог</button>
                    <div className='flex '>
                    <input className='w-[430px] p-2.5 bg-[#FFFFFF] border-t-2 border-l-2 border-b-2 border-gray-400 rounded-l-sm' type="text" placeholder='Искать товары и категории'/>
                    <button className='w-[70px] p-2.5 rounded-e-sm border-gray-400 border-2 bg-[#EDEFF2]'><img src={search} alt="" /></button>
                    </div>
                </from>
                <div className='flex items-center gap-7'>
                    <a className='text-[14px] text-gray-600 hover:text-purple-500 cursor-pointer flex items-center gap-2'><i class="fa-solid text-[24px] fa-user"></i>Войти</a>
                    <a className='text-[14px] text-gray-600 hover:text-purple-500 cursor-pointer flex items-center gap-2' href=""><i class="fa-regular text-[24px] fa-heart"></i>Избранное</a>
                    <a className='text-[14px] text-gray-600 hover:text-purple-500 cursor-pointer flex items-center gap-2' href=""><i class="fa-solid text-[24px] fa-bag-shopping"></i>Корзина</a>
                </div>
            </div>

        </div>
     </div>
     {/* 3 header */}
     <div className='max-w-[1240px] m-auto'>
        <div className='flex items-center justify-between mb-5'>
            <a href="#" className="relative text-[12px] inline-block group font-bold text-[#1F2026]">
            <span className="flex items-center gap-1 relative z-10"> <img className='w-7' src={start} alt="" />Товары неделиe</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[12px] inline-block group font-bold text-[#1F2026]">
            <span className="flex items-center gap-1 relative z-10"> <img className='w-7' src={kurtka} alt="" />Зимняя коллекция</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[12px] inline-block group font-bold text-[#1F2026]">
            <span className="flex items-center gap-1 relative z-10"> <img className='w-7' src={gitara} alt="" />Хобби и творчество</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[12px] inline-block group font-bold text-[#1F2026]">
            <span className="flex items-center gap-1 relative z-10"> <img className='w-7' src={phone} alt="" />Смартфоны</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[14px] inline-block group hover:text-[#1F2026] hover:font-bold text-[#4D4F59]">
            <span className="relative z-10">Туризм, рыбалка и охота</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[14px] inline-block group hover:text-[#1F2026] hover:font-bold text-[#4D4F59]">
            <span className="relative z-10">Электроника</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[14px] inline-block group hover:text-[#1F2026] hover:font-bold text-[#4D4F59]">
            <span className="relative z-10">Бытовая техника</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[14px] inline-block group hover:text-[#1F2026] hover:font-bold text-[#4D4F59]">
            <span className="relative z-10">Одежда</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
            <a href="#" className="relative text-[14px] inline-block group hover:text-[#1F2026] hover:font-bold text-[#4D4F59]">
            <span className="relative z-10">Обувь</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
            </a>
        </div>
        <div>
            <p className='text-[12px] text-[#7E818C] cursor-pointer'><span className='text-[#1F2026]'>Главная /</span>Все категории / Бытовая техника</p>
        </div>
     </div>
    </header>
  )
}

export default Header
