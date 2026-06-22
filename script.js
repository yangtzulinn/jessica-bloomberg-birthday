const eventList = [
  {
    year: 2001,
    age: 0,
    title: "Jessica IPO",
    factor: 0,
    image: "ipo.jpg",
    text: "Jessica was officially listed on the life market. Initial public offering completed successfully."
  },
  {
    year: 2019,
    age: 18,
    title: "Hualien Graduation & Taipei Expansion",
    factor: 0.018,
    image: "hualien-graduation.jpg",
    text: "Jessica graduated from Hualien Girls' High School and relocated to Taipei for Soochow University. Analysts viewed this as a major expansion catalyst."
  },
  {
    year: 2019,
    age: 18,
    title: "First Bangs Cut",
    factor: 0.006,
    image: "bangs.jpg",
    text: "Management announced a major style adjustment. Market reaction was mildly positive despite concerns over fashion volatility."
  },
  {
    year: 2019,
    age: 18,
    title: "Best Friend Partnership",
    factor: 0.025,
    image: "best-friend.jpg",
    text: "Jessica formed a long-term strategic friendship partnership with 夏葳翔. Friendship equity increased significantly."
  },
  {
    year: 2020,
    age: 19,
    title: "Accounting Major Pressure & Family Health Shock",
    factor: -0.035,
    image: "mom-cancer.jpg",
    text: "Accounting studies created sustained pressure. At the same time, Jessica's mother was diagnosed with cancer, triggering a major market shock."
  },
  {
    year: 2020,
    age: 19,
    title: "Recovery Rally & Baptism",
    factor: 0.03,
    image: "baptism.jpg",
    text: "Her mother successfully completed treatment. Jessica was baptized and became a Christian, leading to a strong emotional recovery rally."
  },
  {
    year: 2021,
    age: 20,
    title: "New Hair Color Strategy",
    factor: 0.012,
    image: "hair-color.jpg",
    text: "Jessica began experimenting with different hair colors and new personal styles. Market sentiment improved."
  },
  {
    year: 2022,
    age: 21,
    title: "Deloitte Internship",
    factor: 0.02,
    image: "deloitte.jpg",
    text: "Jessica entered Deloitte for her first internship. Analysts upgraded professional growth expectations."
  },
  {
    year: 2023,
    age: 22,
    title: "NCCU Admission Confirmed",
    factor: 0.035,
    image: "nccu-admission.jpg",
    text: "Jessica applied to NCCU, passed the first round, completed the interview, and was successfully admitted. Target price raised."
  },
  {
    year: 2024,
    age: 23,
    title: "Graduation & Thailand Trip",
    factor: 0.022,
    image: "thailand-trip.jpg",
    text: "Jessica graduated from university and traveled to Thailand with friends. The market priced in strong friendship dividends."
  },
  {
    year: 2024,
    age: 23,
    title: "NCCU First Class Shock",
    factor: -0.012,
    image: "nccu-first-class.jpg",
    text: "Jessica attended her first NCCU class and understood almost nothing. Short-term volatility increased."
  },
  {
    year: 2024,
    age: 23,
    title: "OCBC Internship Rally",
    factor: 0.035,
    image: "ocbc.jpg",
    text: "After a difficult internship search, Jessica finally joined OCBC. Shares rallied sharply on improved career outlook."
  },
  {
    year: 2025,
    age: 24,
    title: "24th Birthday at OCBC",
    factor: 0.025,
    image: "birthday-24.jpg",
    text: "Jessica celebrated her 24th birthday while enjoying her OCBC internship. Happiness index reached a new high."
  },
  {
    year: 2025,
    age: 24,
    title: "Manager Health Shock",
    factor: -0.025,
    image: "manager-brain-tumor.jpg",
    text: "Jessica's supervisor was diagnosed with a brain tumor. Emotional market sentiment weakened significantly."
  },
  {
    year: 2025,
    age: 24,
    title: "UBS Interview",
    factor: 0.015,
    image: "ubs-interview.jpg",
    text: "Jessica attended a UBS interview. Market participants began pricing in new upside potential."
  },
  {
    year: 2025,
    age: 24,
    title: "UBS Internship Confirmed",
    factor: 0.035,
    image: "ubs-intern.jpg",
    text: "Jessica started working at UBS as an Ecology Intern and felt very happy. Analysts upgraded rating to Strong Buy."
  },
  {
    year: 2026,
    age: 24,
    title: "NCCU Graduation Approaching",
    factor: 0.02,
    image: "graduation-2026.jpg",
    text: "Jessica is preparing to graduate from NCCU in June 2026. Long-term outlook remains positive."
  },
  {
    year: 2026,
    age: 25,
    title: "Continuing Interviews",
    factor: 0.018,
    image: "future.jpg",
    text: "Jessica continues interviewing and moving forward. Management guidance remains optimistic. 加油！"
  }
];

let labels = [];
let prices = [];
let price = 100;

eventList.forEach((event, index) => {
  const normalVol = index < 1 ? 0 : (Math.random() * 0.04 - 0.02);
  const eventImpact = event.age * event.factor;

  if (index === 0) {
    price = 100;
  } else {
    price = price * (1 + normalVol + eventImpact);
  }

  labels.push(`${event.year}`);
  prices.push(Number(price.toFixed(2)));
});

const ctx = document.getElementById("lifeChart");

const lifeChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [
      {
        label: "Jessica Life Index",
        data: prices,
        borderWidth: 2,
        tension: 0.25,
        pointRadius: eventList.map(e =>
          Math.abs(e.factor) > 0.02 ? 8 : 4
        ),
        pointHoverRadius: 10
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,

    onClick: function(evt, elements) {
      if (elements.length > 0) {
        const index = elements[0].index;
        showEvent(index);
      }
    },

    plugins: {
      legend: {
        labels: {
          color: "#ffb000"
        }
      },
      tooltip: {
        callbacks: {
          title: function(context) {
            const index = context[0].dataIndex;
            return eventList[index].year + "｜" + eventList[index].title;
          },
          afterLabel: function(context) {
            const event = eventList[context.dataIndex];
            return "Event Factor: " + event.factor;
          }
        }
      }
    },

    scales: {
      x: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "#333333"
        }
      },
      y: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "#333333"
        }
      }
    }
  }
});

function showEvent(index) {
  const event = eventList[index];

  document.getElementById("eventImage").src = "images/" + event.image;
  document.getElementById("eventTitle").textContent =
    event.year + "｜" + event.title;
  document.getElementById("eventText").textContent = event.text;
}

showEvent(0);

const markets = [
  { priceId: "spxPrice", changeId: "spxChange", base: 5432.10, price: 5432.10, step: 15 },
  { priceId: "ndxPrice", changeId: "ndxChange", base: 19120.55, price: 19120.55, step: 45 },
  { priceId: "djiPrice", changeId: "djiChange", base: 39221.80, price: 39221.80, step: 65 },
  { priceId: "rutPrice", changeId: "rutChange", base: 2048.21, price: 2048.21, step: 8 },
  { priceId: "vixPrice", changeId: "vixChange", base: 13.82, price: 13.82, step: 0.15 },

  { priceId: "taiexPrice", changeId: "taiexChange", base: 23456.78, price: 23456.78, step: 55 },
  { priceId: "tsmcPrice", changeId: "tsmcChange", base: 948.00, price: 948.00, step: 5 },
  { priceId: "honhaiPrice", changeId: "honhaiChange", base: 178.50, price: 178.50, step: 1.5 },
  { priceId: "mediatekPrice", changeId: "mediatekChange", base: 1325.00, price: 1325.00, step: 8 },

  { priceId: "usdtwdPrice", changeId: "usdtwdChange", base: 32.15, price: 32.15, step: 0.04 },
  { priceId: "usdjpyPrice", changeId: "usdjpyChange", base: 157.80, price: 157.80, step: 0.18 },
  { priceId: "eurusdPrice", changeId: "eurusdChange", base: 1.0721, price: 1.0721, step: 0.001 },

  { priceId: "us10yPrice", changeId: "us10yChange", base: 4.28, price: 4.28, step: 0.01 },
  { priceId: "wtiPrice", changeId: "wtiChange", base: 78.40, price: 78.40, step: 0.35 },
  { priceId: "goldPrice", changeId: "goldChange", base: 2345.20, price: 2345.20, step: 8 },
  { priceId: "btcPrice", changeId: "btcChange", base: 64820, price: 64820, step: 280 },

  {
    priceId: "tickerPrice",
    changeId: "tickerChange",
    priceId2: "tickerPrice2",
    changeId2: "tickerChange2",
    base: prices[prices.length - 1],
    price: prices[prices.length - 1],
    step: 3.5
  }
];

function updateElement(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function updateChange(id, changePercent) {
  const el = document.getElementById(id);
  if (!el) return;

  el.textContent =
    (changePercent >= 0 ? "+" : "") + changePercent.toFixed(2) + "%";

  el.classList.remove("up", "down");
  el.classList.add(changePercent >= 0 ? "up" : "down");
}

function updateMarkets() {
  markets.forEach(market => {
    const move = (Math.random() - 0.5) * market.step;
    market.price += move;

    const changePercent = ((market.price - market.base) / market.base) * 100;

    let displayPrice;

    if (market.base < 10) {
      displayPrice = market.price.toFixed(4);
    } else if (market.base < 100) {
      displayPrice = market.price.toFixed(2);
    } else if (market.base > 50000) {
      displayPrice = market.price.toFixed(0);
    } else {
      displayPrice = market.price.toFixed(2);
    }

    updateElement(market.priceId, displayPrice);
    updateChange(market.changeId, changePercent);

    if (market.priceId2) updateElement(market.priceId2, displayPrice);
    if (market.changeId2) updateChange(market.changeId2, changePercent);

    if (market.priceId === "tickerPrice") {
      updateElement("lastPrice", displayPrice);
      updateChange("priceChange", changePercent);

      const lastIndex = prices.length - 1;
      prices[lastIndex] = Number(displayPrice);
      lifeChart.data.datasets[0].data[lastIndex] = Number(displayPrice);

      lifeChart.update("none");
    }
  });
}

function renderNewsList() {
  const newsList = document.getElementById("newsList");
  if (!newsList) return;

  newsList.innerHTML = "";

  eventList.forEach((event, index) => {
    const item = document.createElement("div");
    item.className = "news-item";

    item.innerHTML = `
      <div class="date">${event.year}｜${event.age}Y</div>
      <h4>${event.title}</h4>
      <img src="images/${event.image}" alt="${event.title}">
      <p>${event.text}</p>
    `;

    item.addEventListener("click", () => {
      showEvent(index);
      document.getElementById("gp").scrollIntoView({
        behavior: "smooth"
      });
    });

    newsList.appendChild(item);
  });
}

const breakingNews = [
  "2019｜Jessica relocates to Taipei. Expansion plan announced.",
  "2020｜Mother successfully completes treatment.",
  "2020｜Jessica baptized. Faith outlook upgraded.",
  "2022｜Deloitte internship secured.",
  "2023｜NCCU admission confirmed.",
  "2024｜OCBC internship rally continues.",
  "2025｜UBS interview attracts investor attention.",
  "2025｜UBS internship confirmed.",
  "2026｜Graduation approaching. Guidance remains positive."
];

let newsIndex = 0;

function rotateBreakingNews() {
  const news = document.getElementById("breakingNews");
  if (!news) return;

  news.innerHTML =
    "BREAKING NEWS: " + breakingNews[newsIndex];

  newsIndex++;

  if (newsIndex >= breakingNews.length) {
    newsIndex = 0;
  }
}

renderNewsList();
rotateBreakingNews();

setInterval(updateMarkets, 1000);
setInterval(rotateBreakingNews, 3000);