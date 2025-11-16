import React from 'react'
import kotalar from '../../assets/img/kotalar.png'
import dropdawun from '../../assets/svg/dropdawun.svg'
import { PRODUCTS } from '../../data/data'
import star from '../../assets/svg/star.svg'
import savat from '../../assets/svg/savat.svg'
import carta from '../../assets/svg/carta.svg'


const Hero = () => {
   
  return (
    <hero>
        <div className='max-w-[1240px] m-auto'>
            <div className='flex '>
            <div>
                <p className='text-[#1F2026] text-[16px] mb-2'>Категории</p>
                <a className='text-[#1F2026] texxt-[14px]' href="">Все категории</a>
                <div className='flex flex-col gap-3 px-6 mb-4'>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[140px] p-1' href="">Бытовая техника</a>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[200px] p-1' href="">Климатическая техника</a>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[220px] p-1' href="">Крупная бытовая техника</a>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[260px] p-1' href="">Прочие аксессуары и запчасти <br />для бытовой техники</a>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[150px] p-1' href="">Техника для дома</a>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[180px] p-1' href="">Техника для красоты</a>
                <a className='texxt-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:rounded-sm w-[164px] p-1' href="">Техника для кухни</a>
                </div>
                <h3 className='text-[#1F2026] text-[16px] font-semibold'>Цена, сум</h3>
                <div className='flex gap-2 mb-3'>
                    <button className='text-[14px] text-gray-300 w-[132px] cursor-pointer border-gray-300 border-2 p-2 rounded-sm'>от 5000</button>
                    <button className='text-[14px] text-gray-300 w-[132px] cursor-pointer border-gray-300 border-2 p-2 rounded-sm'>до 56000000</button>
                </div>
                <div className='w-[270px] h-0.5 bg-purple-800 mb-10'></div>

                <div className='flex flex-col gap-4 mb-6'>
                    <h3 className='text-[16px] font-semibold text-[#1F2026] mb-4'>Цвет</h3>
                    <div className='flex items-center gap-2'>
                        <button className='py-4 px-4 rounded-full bg-amber-900'></button>
                        <a className='text-[16px]' href="">Коричневый</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='py-4 px-4 rounded-full bg-red-600'></button>
                        <a className='text-[16px]' href="">Красный</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='py-4 px-4 rounded-full bg-emerald-500 '></button>
                        <a className='text-[16px]' href="">Зеленый</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='py-4 px-4 rounded-full bg-stone-500'></button>
                        <a className='text-[16px]' href="">Хаки</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='py-4 px-4 rounded-full bg-purple-500'></button>
                        <a className='text-[16px]' href="">Фиолетовый</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='py-4 px-4 rounded-full bg-fuchsia-500 '></button>
                        <a className='text-[16px]' href="">Розовый</a>
                    </div>
                </div>

                <div className='flex flex-col gap-3 mb-6'>
                    <h3 className='text-[16px] font-semibold text-[#1F2026] mb-4'>Бренд</h3>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">bemonde</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">DEIME</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">DEMARK</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Ecopower</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Homix</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Jackpro</a>
                    </div>
                    <p className='text-[14px] text-gray-300 underline underline-offset-2'>Ещё 456</p>
                </div>

                <div className='flex flex-col gap-3 mb-6'>
                    <h3 className='text-[16px] font-semibold text-[#1F2026] mb-4'>Страна производства</h3>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Австралия</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Англия</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Беларусь</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Босния и Герцеговина</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Венгрия</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input type="checkbox"/>
                        <a href="">Вьетнам</a>
                    </div>
                    <p className='text-[14px] text-gray-300 underline underline-offset-2'>Ещё 39</p>
                </div>
            </div>



            <div>
                <div className='mb-4'>
                    <h2 className='text-[22px] font-semibold'>Бытовая техника</h2>
                    <p className='text-[#4D4F59] text-[14px]'>18 403 товара </p>
                </div>
                <div className='flex items-center gap-5 mb-5'>
                    <button className='w-[120px] bg-[#E6E8ED] text-[12px] text-[#1F2026] p-2 rounded-sm hover:bg-gray-300 cursor-pointer'>Стрижка волос</button>
                    <button className='w-[120px] bg-[#E6E8ED] text-[12px] text-[#1F2026] p-2 rounded-sm hover:bg-gray-300 cursor-pointer'>Укладка волос</button>
                    <button className='w-[150px] bg-[#E6E8ED] text-[12px] text-[#1F2026] p-2 rounded-sm hover:bg-gray-300 cursor-pointer'>Триммеры для волос</button>
                    <button className='w-[85px] bg-[#E6E8ED] text-[12px] text-[#1F2026] p-2 rounded-sm hover:bg-gray-300 cursor-pointer'>Пылесосы</button>
                    <button className='w-[155px] bg-[#E6E8ED] text-[12px] text-[#1F2026] p-2 rounded-sm hover:bg-gray-300 cursor-pointer'>Машинки для стрижки</button>
                    <button className='w-[200px] bg-[#E6E8ED] text-[12px] text-[#1F2026] p-2 rounded-sm hover:bg-gray-300 cursor-pointer'>Измельчение и смешивание</button>
                </div>

                        <div className='flex items-center mb-3'>
                        <p className='text-[#1F2026] text-[12px] '>Сначала показывать:</p>
                        <p className='flex text-[13px]'>Популярные <img src={dropdawun} alt="" /></p>
                        </div>
                <div className='w-[950xp] rounded-md border-2 border-gray-300 flex  items-center  gap-4 p-3 px-8'>
                    <div>
                        <img src={kotalar} alt="" />
                    </div>
                    <div>
                        <p className='mb-3 texxt-[#1F2026] texxt-[14px]'>В результатах поиска есть товары «для взрослых». <br />Можем показать их — скажите, вам уже есть 18 лет?</p>
                        <div className='flex gap-3'>
                            <button className='w-[60px] border-2 border-gray-400 text-[14px] text-gray-400 rounded-md p-2 cursor-pointer'>Нет</button>
                            <button className='w-[150px] rounded-md bg-[#7000FF] text-white p-2 hover:bg-purple-700 cursor-pointer'>Да, мне есть 18</button>
                        </div>
                    </div>

                </div>


                <div className='grid grid-cols-2 md:grid-cols-4 gap-4'> 
                {PRODUCTS.map(item => (
                 <div key={item.id} className="w-[215px] shadow">
                <img src={item.image} alt={item.title} className="w-full rounded-md object-cover" />
                <p className=" flex items-center gap-1 text-[#7F4DFF] text-[14px]">{item.price} so’m <img src={carta} alt="" /></p>
                <p className='text-[12px] text-[#7E818C]'>{item.old_price}</p>
                <p className='text-[11px] bg-[#FFFF00] w-[75px] p-1 rounded-md'>{item.discount}  сум/мес</p>
                <h3 className="mt-2 text-[14px] mb-1">{item.title}</h3>
                <p className='flex items-center gap-1 text-[12px] text-[#7E818C] mb-1'><img src={star} alt="" />{item.rating} (отзывов)</p>
                <button className='w-full bg-[#7000FF] rounded-md flex items-center justify-center text-white p-2'><img src={savat} alt="" />Завтра</button>
               </div>
                 ))}
                </div>  


                
            </div>
            </div>
        </div>
        
    </hero>
  )
}

export default Hero