import React from 'react'
import aple from '../../assets/img/aple.png'
import play from '../../assets/img/play.png'
import insta from '../../assets/img/insta.png'
import teligram from '../../assets/img/teligram.png'
import fayzbuk from '../../assets/img/fayzbuk.png'
import yutube from '../../assets/img/yutube.png'

const Footer = () => {
  return (
    <footer>
        <div className='max-w-[1240px] m-auto'>
            <div className='flex justify-between'>
                <div className='flex gap-3 flex-col'>
                    <p className='text-[14px]'>О нас</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Пункты выдачи</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Вакансии</p>
                </div>
                <div className='flex gap-3 flex-col'>
                    <p className='text-[14px]'>Пользователямс</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Связаться с нами</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Вопрос - Ответ</p>
                </div>
                <div className='flex gap-3 flex-col'>
                    <p className='text-[14px]'>Для предпринимателей</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Продавайте на Uzum</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Вход для продавцов</p>
                    <p className='text-[12px] cursor-pointer text-[#8B8E99]'>Вход для продавцов</p>
                </div>
                <div className='flex gap-3 flex-col mb-2'>
                    <p className='text-[14px]'>Скачать приложение</p>
                   <div className='flex gap-2'>
                     <img src={aple} alt="" />
                     <img src={play} alt="" />
                   </div>
                     <p className='text-[14px] mb-3'>Uzum в соцсетях</p>
                     <div className='flex gap-2'>
                        <img src={insta} alt="" />
                        <img src={teligram} alt="" />
                        <img src={fayzbuk} alt="" />
                        <img src={yutube} alt="" />
                     </div>
                </div>
            </div>
            <div>
                <div className='h-0.5 w-full bg-gray-300 mb-3'></div>
                <div className='flex justify-between py-1'>
                    <div className='flex gap-2'>
                        <p className='text-[14px]'>Соглашение о конфиденциальности</p>
                        <p className='text-[14px]'>Пользовательское соглашение</p>
                    </div>
                    <p className='text-[11px] text-[#7E818C]'>«2025© ООО «UZUM MARKET». ИНН 309376127. Все права защищены»</p>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer