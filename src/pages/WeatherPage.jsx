import { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { useNavigate, useParams } from 'react-router';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const cityMapping = {
    서울:'Seoul',
    인천:'Incheon',
    수원:'Suwon-si',
    성남:'Seongnam-si',
    고양:'Goyang-si',
    부산:'Busan',
    대구:'Daegu',
    광주:'Gwangju',
    대전:'Daejeon',
    울산:'Ulsan',
    세종:'Sejong',
    강릉:'Gangneung',
    }
    const Container = styled.div`
    text-align:center;
    padding:40px 20px;
    `;
    const WeatherCard = styled.div`
    display:inline-block;
    background:#f8f9fc;
    border:1px solid #dde1ec;
    border-radius:16px;
    padding:32px 40px;
    margin:20px auto;
    min-width:280px;
    box-shadow:0 2px 12px rgba(0,0,0,0.1);
    `;

    const Button = styled.button`
    padding:10px 24px;
    font-size:16px;
    cursor:pointer;
    background-color:#3b6fd4;
    color:#fff;
    border:0 none;
    border-radius:8px;
    margin-top:16px;
    transition:background-color 0.2s;
    &:hover{
        background-color:#2d55a8;
    }
    `;
    const LoadingSpinner = styled.div`
    border:4px solid #eee;
    border-top:4px solid #3b6fd4;
    border-radius:50%;
    width:60px;
    height:60px;
    margin:20px auto;
    animation:spin 2.5s linear infinite;
    @keyframes spin{
        0%{  transform:rotate(0deg);  }
        100%{transform:rotate(360deg);}
    }
    `;

    function WeatherPage(){
    const navigate = useNavigate();
    const { region, city } = useParams();
    const [weatherData, setWeatherData] = useState(null);

    useEffect(()=>{
        const fetchWeather = async () => {
        const mappedCity = cityMapping[city] || city;
        try{
            const response = await axios.get(
            'https://api.openweathermap.org/data/2.5/weather',
            {
                params:{
                q:`${mappedCity},KR`,
                appid:API_KEY,
                units:'metric',
                lang:'kr'
                }
            }
            )
            setWeatherData(response.data);
        } catch (error) {
            const message = error.response?.data?.message ?? '날씨 정보를 가져오는데 실패했습니다.'
            alert(message);
        }
        }
        fetchWeather();
    }, [city])

    return(
        <Container>
        <h1>{`${region}지역 - ${city}의 날씨 정보 안내`}</h1>
        {
            weatherData ? (
            <WeatherCard>
                <h2>{weatherData.weather[0].description}</h2>{ /* 날씨 상태 설명:맑음,흐림,구름조금... */}
                <p><strong>{new Date().toLocaleDateString()}</strong></p>
                <p>온도 : {weatherData.main.temp}ºC</p>
                <p>체감온도 : {weatherData.main.feels_like}ºC</p>
                <p>풍속 : {weatherData.wind.speed}m/s</p>
                <p>습도 : {weatherData.main.humidity}%</p>
            </WeatherCard>
            ) : (
            <div>
                <LoadingSpinner />
                <p>날씨 정보를 불러오는 중입니다...</p>
            </div>
            )
        }
        <br />
        <Button onClick={()=> navigate('/')}> 다른지역 선택하기 </Button>
        </Container>
    )
}

export default WeatherPage