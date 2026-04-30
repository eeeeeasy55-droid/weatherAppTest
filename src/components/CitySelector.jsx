import { useState } from "react";
import styled from 'styled-components';

const SelectorWrap = styled.div`
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-top: 16px;
    `;
    const StyledSelect = styled.select`
    padding: 10px 16px;
    font-size: 16px;
    border: 1px solid #dde1ec;
    border-radius: 8px;
    background: #fff;
    color: #1e2235;
    cursor: pointer;
    min-width: 140px;
    outline: none;
    &:focus {
        border-color:#3b6fd4;
        box-shadow:0 0 0 2px rgba(59, 111, 212, 0.2);
    }
    `;

    function CitySelector({citiesRegion,selectedRegion,setSelectedRegion,setSelectedCity,onCitySelect}){
    const [selectedCityState, setSelectedCityState] = useState('');
    const regionChange = (e) =>{
        setSelectedRegion(e.target.value);
        setSelectedCity('');  // 기존 도시선택 초기화
        setSelectedCityState(''); //내부 도시 상태 초기화
    }
    const cityChange = (e) =>{
        const city = e.target.value;
        setSelectedCityState(city);  
        onCitySelect(city);  //부모에서 받은 페이지 이동 함수 
    }

    return(
        <SelectorWrap>
        <StyledSelect value={selectedRegion} onChange={regionChange}>
            <option value=""> 지역 선택</option>
            {Object.keys(citiesRegion).map((region) => (
            <option key={region} value={region}>{region}</option>
            ))}
        </StyledSelect>
        {
            selectedRegion && (
            <StyledSelect value={selectedCityState} onChange={cityChange}>
                <option value=""> 도시 선택</option>
                {
                citiesRegion[selectedRegion].map((city) => (
                    <option key={city} value={city}>{city}</option>
                ))
                }
            </StyledSelect>
            )
        }      
        </SelectorWrap>
    )
}

export default CitySelector;