const countries = document.getElementById('countries');
const resultCountry = document.getElementById('resultCountry');
const searchInput = document.getElementById('searchinp');
const searchBtn = document.getElementById('searchBtn');

let allCountries = [];

const getAllCountries = async () => {
    const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags');
    const data = await response.json();

    allCountries = data;
    renderCountries(data);
};

const renderCountries = (data) => {
    countries.innerHTML = '';

    data.forEach(country => {
        const div = document.createElement('div');

        const nameCountry = document.createElement('p');
        const officialCountry = document.createElement('p');
        const flags = document.createElement('img');

        nameCountry.textContent = country.name.common;
        officialCountry.textContent = country.name.official;
        flags.setAttribute('src', country.flags.svg);
        flags.setAttribute('width', '100');

        div.append(flags, nameCountry, officialCountry);
        countries.appendChild(div);
    });
};

const searchCountry = () => {
    const value = searchInput.value.trim().toLowerCase();

    if (!value) {
        return;
    }

    resultCountry.innerHTML = '';

    try {

        const foundCountry = allCountries.find(country =>
            country.name.common.toLowerCase() === value
        );

        if (!foundCountry) {
            console.error('Страна не найдена');
            resultCountry.textContent = 'Страна не найдена';
            return;
        }

        const div = document.createElement('div');

        const nameCountry = document.createElement('p');
        const officialCountry = document.createElement('p');
        const flags = document.createElement('img');

        nameCountry.textContent = foundCountry.name.common;
        officialCountry.textContent = foundCountry.name.official;
        flags.src = foundCountry.flags.svg;
        flags.width = 120;

        div.append(flags, nameCountry, officialCountry);
        resultCountry.appendChild(div);

    } catch (error) {
        console.error(error);
        resultCountry.textContent = 'Страна не найдена';
    }
};

searchBtn.addEventListener('click', searchCountry);

getAllCountries();