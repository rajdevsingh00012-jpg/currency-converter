
/* =====================================
   GLOBERATE CURRENCY CONVERTER
   Fixed rates - No exchange rate API
===================================== */

// All rates are illustrative reference values.
// Each value represents units per 1 USD.

const rates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.5,
    JPY: 149.5,
    CNY: 7.09,
    CAD: 1.36,
    AUD: 1.53,
    CHF: 0.88,
    SGD: 1.34,
    HKD: 7.82,
    NZD: 1.66,
    KRW: 1330,
    TWD: 31.5,
    THB: 35.5,
    MYR: 4.72,
    IDR: 15600,
    PHP: 56.2,
    VND: 24500,
    PKR: 278,
    BDT: 110,
    LKR: 300,
    NPR: 133.6,
    AED: 3.6725,
    SAR: 3.75,
    QAR: 3.64,
    KWD: 0.307,
    BHD: 0.377,
    OMR: 0.385,
    ILS: 3.7,
    TRY: 32.5,
    RUB: 91,
    UAH: 39.5,
    PLN: 4,
    CZK: 23.3,
    HUF: 360,
    RON: 4.58,
    SEK: 10.4,
    NOK: 10.6,
    DKK: 6.87,
    ZAR: 18.2,
    NGN: 1500,
    EGP: 48.5,
    KES: 129,
    GHS: 15.2,
    MAD: 10,
    BRL: 5.15,
    MXN: 16.7,
    ARS: 900,
    CLP: 930
};


// Currency and country information

const currencies = {
    USD: ["United States", "US Dollar", "🇺🇸", "us"],
    EUR: ["Eurozone", "Euro", "🇪🇺", "eu"],
    GBP: ["United Kingdom", "British Pound", "🇬🇧", "gb"],
    INR: ["India", "Indian Rupee", "🇮🇳", "in"],
    JPY: ["Japan", "Japanese Yen", "🇯🇵", "jp"],
    CNY: ["China", "Chinese Yuan", "🇨🇳", "cn"],
    CAD: ["Canada", "Canadian Dollar", "🇨🇦", "ca"],
    AUD: ["Australia", "Australian Dollar", "🇦🇺", "au"],
    CHF: ["Switzerland", "Swiss Franc", "🇨🇭", "ch"],
    SGD: ["Singapore", "Singapore Dollar", "🇸🇬", "sg"],
    HKD: ["Hong Kong", "Hong Kong Dollar", "🇭🇰", "hk"],
    NZD: ["New Zealand", "New Zealand Dollar", "🇳🇿", "nz"],
    KRW: ["South Korea", "South Korean Won", "🇰🇷", "kr"],
    TWD: ["Taiwan", "New Taiwan Dollar", "🇹🇼", "tw"],
    THB: ["Thailand", "Thai Baht", "🇹🇭", "th"],
    MYR: ["Malaysia", "Malaysian Ringgit", "🇲🇾", "my"],
    IDR: ["Indonesia", "Indonesian Rupiah", "🇮🇩", "id"],
    PHP: ["Philippines", "Philippine Peso", "🇵🇭", "ph"],
    VND: ["Vietnam", "Vietnamese Dong", "🇻🇳", "vn"],
    PKR: ["Pakistan", "Pakistani Rupee", "🇵🇰", "pk"],
    BDT: ["Bangladesh", "Bangladeshi Taka", "🇧🇩", "bd"],
    LKR: ["Sri Lanka", "Sri Lankan Rupee", "🇱🇰", "lk"],
    NPR: ["Nepal", "Nepalese Rupee", "🇳🇵", "np"],
    AED: ["UAE", "UAE Dirham", "🇦🇪", "ae"],
    SAR: ["Saudi Arabia", "Saudi Riyal", "🇸🇦", "sa"],
    QAR: ["Qatar", "Qatari Riyal", "🇶🇦", "qa"],
    KWD: ["Kuwait", "Kuwaiti Dinar", "🇰🇼", "kw"],
    BHD: ["Bahrain", "Bahraini Dinar", "🇧🇭", "bh"],
    OMR: ["Oman", "Omani Rial", "🇴🇲", "om"],
    ILS: ["Israel", "Israeli Shekel", "🇮🇱", "il"],
    TRY: ["Türkiye", "Turkish Lira", "🇹🇷", "tr"],
    RUB: ["Russia", "Russian Ruble", "🇷🇺", "ru"],
    UAH: ["Ukraine", "Ukrainian Hryvnia", "🇺🇦", "ua"],
    PLN: ["Poland", "Polish Zloty", "🇵🇱", "pl"],
    CZK: ["Czechia", "Czech Koruna", "🇨🇿", "cz"],
    HUF: ["Hungary", "Hungarian Forint", "🇭🇺", "hu"],
    RON: ["Romania", "Romanian Leu", "🇷🇴", "ro"],
    SEK: ["Sweden", "Swedish Krona", "🇸🇪", "se"],
    NOK: ["Norway", "Norwegian Krone", "🇳🇴", "no"],
    DKK: ["Denmark", "Danish Krone", "🇩🇰", "dk"],
    ZAR: ["South Africa", "South African Rand", "🇿🇦", "za"],
    NGN: ["Nigeria", "Nigerian Naira", "🇳🇬", "ng"],
    EGP: ["Egypt", "Egyptian Pound", "🇪🇬", "eg"],
    KES: ["Kenya", "Kenyan Shilling", "🇰🇪", "ke"],
    GHS: ["Ghana", "Ghanaian Cedi", "🇬🇭", "gh"],
    MAD: ["Morocco", "Moroccan Dirham", "🇲🇦", "ma"],
    BRL: ["Brazil", "Brazilian Real", "🇧🇷", "br"],
    MXN: ["Mexico", "Mexican Peso", "🇲🇽", "mx"],
    ARS: ["Argentina", "Argentine Peso", "🇦🇷", "ar"],
    CLP: ["Chile", "Chilean Peso", "🇨🇱", "cl"]
};


// Select HTML elements

const from = document.querySelector("#fromCurrency");
const to = document.querySelector("#toCurrency");
const amount = document.querySelector("#amount");

let chart;


// Populate currency dropdowns

for (const [code, data] of Object.entries(currencies)) {

    from.add(
        new Option(`${data[2]} ${code} - ${data[1]}`, code)
    );

    to.add(
        new Option(`${data[2]} ${code} - ${data[1]}`, code)
    );
}

from.value = "USD";
to.value = "INR";


// Formatting numbers

function formatNumber(number) {

    return new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2
    }).format(number);

}


// Calculate exchange rate

function getRate(fromCurrency, toCurrency) {

    return rates[toCurrency] / rates[fromCurrency];

}


// Update country information

function updateCountry(type) {

    const currency = type === "from"
        ? from.value
        : to.value;

    const data = currencies[currency];

    const prefix = type;

    document.getElementById(prefix + "Flag").textContent = data[2];

    document.getElementById(prefix + "Country").textContent = data[0];

    document.getElementById(prefix + "Code").textContent =
        `${currency} · ${data[1]}`;

    document.getElementById(prefix + "Photo").innerHTML =
        `<img src="https://flagcdn.com/w320/${data[3]}.png"
        alt="${data[0]} flag">`;

}


// Convert currency

function convertCurrency() {

    const value = Number(amount.value);

    const fromCurrency = from.value;

    const toCurrency = to.value;

    if (!Number.isFinite(value) || value < 0 || amount.value === "") {

        document.querySelector("#result").textContent = "Enter amount";

        return;
    }

    const exchangeRate = getRate(fromCurrency, toCurrency);

    const convertedAmount = value * exchangeRate;

    document.querySelector("#result").textContent =
        formatNumber(convertedAmount);

    document.querySelector("#rateText").textContent =
        `1 ${fromCurrency} = ${exchangeRate.toLocaleString(
            undefined,
            { maximumFractionDigits: 6 }
        )} ${toCurrency} · Fixed reference rate`;

    document.querySelector("#chartFootText").textContent =
        `1 ${fromCurrency} = ${exchangeRate.toFixed(5)} ${toCurrency}`;

    document.querySelector("#chartSubtitle").textContent =
        `${fromCurrency} to ${toCurrency} · Illustrative ±5% variation`;

    updateChart(fromCurrency, toCurrency, exchangeRate);

}


// Create illustrative graph

function updateChart(fromCurrency, toCurrency, rate) {

    const canvas = document.querySelector("#rateChart");

    const labels = [
        "-5%",
        "-2.5%",
        "Reference rate",
        "+2.5%",
        "+5%"
    ];

    const values = [
        rate * 0.95,
        rate * 0.975,
        rate,
        rate * 1.025,
        rate * 1.05
    ];

    if (chart) {

        chart.destroy();

    }

    chart = new Chart(canvas, {

        type: "line",

        data: {

            labels: labels,

            datasets: [{

                label: `${fromCurrency} to ${toCurrency}`,

                data: values,

                borderColor: "#79ad4e",

                backgroundColor: "rgba(121,173,78,0.12)",

                borderWidth: 3,

                fill: true,

                tension: 0.35,

                pointRadius: 5,

                pointHoverRadius: 8,

                pointBackgroundColor: "#79ad4e"

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: false

                },

                tooltip: {

                    callbacks: {

                        label: function(context) {

                            return context.parsed.y.toFixed(5)
                                + " " + toCurrency;

                        }

                    }

                }

            },

            scales: {

                x: {

                    grid: {

                        display: false

                    }

                },

                y: {

                    grid: {

                        color: "#eff2ef"

                    }

                }

            }

        }

    });

    document.querySelector("#chartLoading").style.display = "none";

}


// Swap currencies

document.querySelector("#swapBtn").addEventListener("click", function() {

    const temp = from.value;

    from.value = to.value;

    to.value = temp;

    updateCountry("from");

    updateCountry("to");

    convertCurrency();

});


// Event listeners

from.addEventListener("change", function() {

    updateCountry("from");

    convertCurrency();

});

to.addEventListener("change", function() {

    updateCountry("to");

    convertCurrency();

});

amount.addEventListener("input", convertCurrency);

document.querySelector("#convertBtn")
    .addEventListener("click", convertCurrency);


// Initialize website

updateCountry("from");

updateCountry("to");

convertCurrency();

