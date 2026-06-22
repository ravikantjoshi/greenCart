import React from 'react';
import MainBanner from '../comnponents/MainBanner';
import Categories from '../comnponents/Categories';
import BestSeller from '../comnponents/BestSeller';
import BottomBanner from '../comnponents/BOttomBanner';
import NewsLetter from '../comnponents/NewsLetter';

const Home = () => {
  return (
    <div className='mt-10'>
        <MainBanner/>
        <Categories/>
        <BestSeller/>
        <BottomBanner/>
        <NewsLetter/>
    </div>
  )
}

export default Home