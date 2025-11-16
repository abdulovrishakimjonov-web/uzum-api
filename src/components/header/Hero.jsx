import React, { useState } from 'react'
import kotalar from '../../assets/img/kotalar.png'
import dropdawun from '../../assets/svg/dropdawun.svg'
import { PRODUCTS } from '../../data/data'
import star from '../../assets/svg/star.svg'
import savat from '../../assets/svg/savat.svg'
import carta from '../../assets/svg/carta.svg'
import left from '../../assets/svg/left.svg'
import rait from '../../assets/svg/rait.svg'


const Hero = () => {
  const [selectedColors, setSelectedColors] = useState([])
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedCountries, setSelectedCountries] = useState([])
  const [minPrice, setMinPrice] = useState('5000')
  const [maxPrice, setMaxPrice] = useState('56000000')

  const colors = [
    { name: 'Коричневый', bg: 'bg-amber-900' },
    { name: 'Красный', bg: 'bg-red-600' },
    { name: 'Зеленый', bg: 'bg-emerald-500' },
    { name: 'Хаки', bg: 'bg-stone-500' },
    { name: 'Фиолетовый', bg: 'bg-purple-500' },
    { name: 'Розовый', bg: 'bg-fuchsia-500' }
  ]

  const brands = ['bemonde', 'DEIME', 'DEMARK', 'Ecopower', 'Homix', 'Jackpro']
  const countries = ['Австралия', 'Англия', 'Беларусь', 'Босния и Герцеговина', 'Венгрия', 'Вьетнам']

  const toggleColor = (colorName) => {
    setSelectedColors(prev => 
      prev.includes(colorName) ? prev.filter(c => c !== colorName) : [...prev, colorName]
    )
  }

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    )
  }

  const toggleCountry = (country) => {
    setSelectedCountries(prev =>
      prev.includes(country) ? prev.filter(c => c !== country) : [...prev, country]
    )
  }
   
  return (
    <div className='bg-gray-50 min-h-screen py-6'>
        <div className='max-w-[1240px] m-auto px-4'>
            <div className='flex flex-col lg:flex-row gap-6'>
            {/* Sidebar Filter */}
            <div className='w-full lg:w-[280px] shrink-0'>
                <div className='bg-white rounded-lg p-5 shadow-sm sticky top-4'>
                <p className='text-[#1F2026] text-[16px] font-semibold mb-2'>Категории</p>
                <a className='text-[#1F2026] text-[14px] font-medium block mb-2' href="">Все категории</a>
                <div className='flex flex-col gap-2 px-4 mb-6'>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Бытовая техника</a>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Климатическая техника</a>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Крупная бытовая техника</a>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Прочие аксессуары и запчасти для бытовой техники</a>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Техника для дома</a>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Техника для красоты</a>
                <a className='text-[14px] text-[#757575] hover:bg-[#E6E8ED] hover:text-[#1F2026] rounded-sm p-2 transition-all' href="">Техника для кухни</a>
                </div>

                <h3 className='text-[#1F2026] text-[16px] font-semibold mb-3'>Цена, сум</h3>
                <div className='flex gap-2 mb-4'>
                    <input 
                      type="text" 
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder='от 5000'
                      className='text-[14px] text-gray-700 w-full border-gray-300 border-2 p-2 rounded-sm focus:outline-none focus:border-purple-600'
                    />
                    <input 
                      type="text" 
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder='до 56000000'
                      className='text-[14px] text-gray-700 w-full border-gray-300 border-2 p-2 rounded-sm focus:outline-none focus:border-purple-600'
                    />
                </div>
                <div className='w-full h-0.5 bg-purple-600 mb-6'></div>

                <div className='flex flex-col gap-3 mb-6'>
                    <h3 className='text-[16px] font-semibold text-[#1F2026] mb-2'>Цвет</h3>
                    {colors.map(({ name, bg }) => (
                      <div key={name} className='flex items-center gap-3 cursor-pointer' onClick={() => toggleColor(name)}>
                        <button className={`py-4 px-4 rounded-full ${bg} border-2 ${selectedColors.includes(name) ? 'border-purple-600 ring-2 ring-purple-200' : 'border-transparent'} transition-all`}></button>
                        <span className={`text-[16px] ${selectedColors.includes(name) ? 'text-purple-600 font-semibold' : 'text-[#1F2026]'}`}>{name}</span>
                      </div>
                    ))}
                </div>

                <div className='flex flex-col gap-3 mb-6'>
                    <h3 className='text-[16px] font-semibold text-[#1F2026] mb-2'>Бренд</h3>
                    {brands.map(brand => (
                      <div key={brand} className='flex items-center gap-2'>
                        <input 
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => toggleBrand(brand)}
                          className='w-4 h-4 text-purple-600 rounded cursor-pointer'
                        />
                        <span className={`text-[16px] cursor-pointer ${selectedBrands.includes(brand) ? 'text-purple-600 font-semibold' : 'text-[#1F2026]'}`}>{brand}</span>
                      </div>
                    ))}
                    <p className='text-[14px] text-gray-400 underline underline-offset-2 cursor-pointer hover:text-gray-600'>Ещё 456</p>
                </div>

                <div className='flex flex-col gap-3 mb-6'>
                    <h3 className='text-[16px] font-semibold text-[#1F2026] mb-2'>Страна производства</h3>
                    {countries.map(country => (
                      <div key={country} className='flex items-center gap-2'>
                        <input 
                          type="checkbox"
                          checked={selectedCountries.includes(country)}
                          onChange={() => toggleCountry(country)}
                          className='w-4 h-4 text-purple-600 rounded cursor-pointer'
                        />
                        <span className={`text-[16px] cursor-pointer ${selectedCountries.includes(country) ? 'text-purple-600 font-semibold' : 'text-[#1F2026]'}`}>{country}</span>
                      </div>
                    ))}
                    <p className='text-[14px] text-gray-400 underline underline-offset-2 cursor-pointer hover:text-gray-600'>Ещё 39</p>
                </div>
                </div>
            </div>



            <div className='flex-1'>
                <div className='mb-4'>
                    <h2 className='text-[22px] font-semibold'>Бытовая техника</h2>
                    <p className='text-[#4D4F59] text-[14px]'>18 403 товара </p>
                </div>
                <div className='flex flex-wrap items-center gap-3 mb-5'>
                    <button className='px-4 py-2 bg-[#E6E8ED] text-[12px] text-[#1F2026] rounded-sm hover:bg-gray-300 cursor-pointer transition-all'>Стрижка волос</button>
                    <button className='px-4 py-2 bg-[#E6E8ED] text-[12px] text-[#1F2026] rounded-sm hover:bg-gray-300 cursor-pointer transition-all'>Укладка волос</button>
                    <button className='px-4 py-2 bg-[#E6E8ED] text-[12px] text-[#1F2026] rounded-sm hover:bg-gray-300 cursor-pointer transition-all'>Триммеры для волос</button>
                    <button className='px-4 py-2 bg-[#E6E8ED] text-[12px] text-[#1F2026] rounded-sm hover:bg-gray-300 cursor-pointer transition-all'>Пылесосы</button>
                    <button className='px-4 py-2 bg-[#E6E8ED] text-[12px] text-[#1F2026] rounded-sm hover:bg-gray-300 cursor-pointer transition-all'>Машинки для стрижки</button>
                    <button className='px-4 py-2 bg-[#E6E8ED] text-[12px] text-[#1F2026] rounded-sm hover:bg-gray-300 cursor-pointer transition-all'>Измельчение и смешивание</button>
                </div>

                <div className='flex items-center mb-3'>
                  <p className='text-[#1F2026] text-[12px] mr-2'>Сначала показывать:</p>
                  <p className='flex text-[13px] items-center cursor-pointer hover:text-purple-600'>Популярные <img src={dropdawun} alt="" className='ml-1' /></p>
                </div>

                <div className='rounded-md border-2 border-gray-300 mb-8 flex flex-col md:flex-row items-center gap-4 p-4 px-6 bg-white'>
                    <div className='shrink-0'>
                        <img src={kotalar} alt="" className='w-20 h-20 object-contain' />
                    </div>
                    <div>
                        <p className='mb-3 text-[#1F2026] text-[14px]'>В результатах поиска есть товары «для взрослых». <br />Можем показать их — скажите, вам уже есть 18 лет?</p>
                        <div className='flex gap-3'>
                            <button className='px-6 py-2 border-2 border-gray-400 text-[14px] text-gray-400 rounded-md cursor-pointer hover:bg-gray-50 transition-all'>Нет</button>
                            <button className='px-6 py-2 rounded-md bg-[#7000FF] text-white hover:bg-purple-700 cursor-pointer transition-all'>Да, мне есть 18</button>
                        </div>
                    </div>
                </div>


                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10'> 
                {PRODUCTS.map(item => (
                 <div key={item.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-all overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                  <div className='p-4'>
                    <p className="flex items-center gap-1 text-[#7F4DFF] text-[14px] font-semibold mb-1">{item.price} so'm <img src={carta} alt="" className='w-4 h-4' /></p>
                    <p className='text-[12px] text-[#7E818C] line-through mb-1'>{item.old_price}</p>
                    <p className='text-[11px] bg-[#FFFF00] inline-block px-2 py-1 rounded-md mb-2'>{item.discount} сум/мес</p>
                    <h3 className="text-[14px] text-[#1F2026] mb-2 line-clamp-2">{item.title}</h3>
                    <p className='flex items-center gap-1 text-[12px] text-[#7E818C] mb-3'><img src={star} alt="" className='w-4 h-4' />{item.rating} (отзывов)</p>
                    <button className='w-full bg-[#7000FF] rounded-md cursor-pointer hover:bg-indigo-800 transition-all flex items-center justify-center gap-2 text-white py-2'>
                      <img src={savat} alt="" className='w-4 h-4' />Завтра
                    </button>
                  </div>
               </div>
                 ))}
                </div>  

                <div className='mb-12'>
                    <button className='bg-[#E6E8ED] w-full mb-5 hover:bg-gray-300 transition-all rounded-md p-3 font-medium text-[#1F2026]'>
                        Показать ещё 48
                    </button>
                    <div className='flex items-center gap-4 justify-center flex-wrap'>
                      <div>
                          <p className='text-[14px] cursor-pointer text-gray-400 flex items-center gap-2 hover:text-gray-600 transition-all'>
                            <img src={left} alt="" className='w-4 h-4' />Назад
                          </p>
                      </div>
                      <div className='flex gap-2'>
                          <button className='w-[41px] h-[41px] cursor-pointer rounded-md border-gray-300 border-2 text-gray-600 hover:border-purple-600 hover:text-purple-600 transition-all'>1</button>
                          <button className='w-[41px] h-[41px] cursor-pointer rounded-md border-gray-300 border-2 text-gray-600 hover:border-purple-600 hover:text-purple-600 transition-all'>2</button>
                          <button className='w-[41px] h-[41px] cursor-pointer rounded-md border-gray-300 border-2 text-gray-600 hover:border-purple-600 hover:text-purple-600 transition-all'>3</button>
                          <button className='w-[41px] h-[41px] cursor-pointer rounded-md border-gray-300 border-2 text-gray-400'>...</button>
                      </div>
                      <div>
                          <p className='text-[14px] cursor-pointer text-gray-400 flex items-center gap-2 hover:text-gray-600 transition-all'>
                            Вперёд<img src={rait} alt="" className='w-4 h-4' />
                          </p>
                      </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Hero