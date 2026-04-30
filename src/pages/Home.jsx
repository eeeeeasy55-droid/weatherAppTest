import { useState, useEffect} from 'react'

import CitySelector from '../components/CitySelector'

import styled from 'styled-components';

import { useNavigate } from 'react-router';

​

const citiesRegion = {

  서울:['서울'],

  인천:['인천'],

  경기:['인천','수원','성남','고양'],

  부산:['부산'],

  대구:['대구'],

  울산:['울산'],

  세종:['세종'],

  광주:['광주'],

  대전:['대전'],

  강릉:['강릉']

};

const Container = styled.div`

  text-align:center;

  padding:40px 20px;

`;

const Title = styled.h1`

  font-size:28px;

  margin-bottom:24px;

  color:#1e2235;

`;

​

function Home(){

  const [selectedRegion, setSelectedRegion] = useState('');

  const [selectedCity, setSelectedCity] = useState('');

  const navigate = useNavigate();

​

  useEffect(() => {

    const savedRegion = localStorage.getItem('selectedRegion');

    const savedCity = localStorage.getItem('selectedCity');

    if (savedRegion)  setSelectedRegion(savedRegion);

    if (savedCity)  setSelectedCity(savedCity);

  }, []);

​

  const citySelect = (city) => {

    setSelectedCity(city);

    localStorage.setItem('selectedCity', city);

    localStorage.setItem('selectedRegion', selectedRegion);

    navigate(`/weather/${selectedRegion}/${city}`);

  }

​

  return(

    <Container className="home">

      <Title>날씨 애플리케이션(지역선택)</Title>

      <CitySelector

        citiesRegion={citiesRegion}  //자식에게 전달하는 전체 지역데이터

        setSelectedRegion={setSelectedRegion} //지역선택함수 전달

        setSelectedCity={setSelectedCity}     //도시선택함수 전달

        selectedRegion={selectedRegion}   //현재 선택된 지역값 전달

        onCitySelect={citySelect}         //최종 도시 선택시 실행할 함수 전달

      />

    </Container>

  )

}

export default Home