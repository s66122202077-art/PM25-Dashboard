const data = [

  {
    name:"กรุงเทพมหานคร",
    pm:42,
    lat:13.7563,
    lng:100.5018
  },

  {
    name:"เชียงใหม่",
    pm:78,
    lat:18.7883,
    lng:98.9853
  },

  {
    name:"เชียงราย",
    pm:65,
    lat:19.9105,
    lng:99.8406
  },

  {
    name:"ภูเก็ต",
    pm:18,
    lat:7.8804,
    lng:98.3923
  },

  {
    name:"ขอนแก่น",
    pm:35,
    lat:16.4419,
    lng:102.8350
  },

  {
    name:"นครราชสีมา",
    pm:28,
    lat:14.9799,
    lng:102.0977
  },

  {
    name:"ชลบุรี",
    pm:31,
    lat:13.3611,
    lng:100.9847
  },

  {
    name:"พระนครศรีอยุธยา",
    pm:39,
    lat:14.3532,
    lng:100.5689
  },

  {
    name:"ปทุมธานี",
    pm:44,
    lat:14.0208,
    lng:100.5250
  },

  {
    name:"สมุทรปราการ",
    pm:40,
    lat:13.5991,
    lng:100.5998
  },

  {
    name:"อุดรธานี",
    pm:29,
    lat:17.4138,
    lng:102.7870
  },

  {
    name:"สุราษฎร์ธานี",
    pm:22,
    lat:9.1382,
    lng:99.3215
  },

  {
    name:"หาดใหญ่",
    pm:19,
    lat:7.0084,
    lng:100.4747
  },

  {
    name:"ปัตตานี",
    pm:24,
    lat:6.8694,
    lng:101.2505
  },

  {
    name:"นราธิวาส",
    pm:21,
    lat:6.4264,
    lng:101.8253
  }

];


/* DASHBOARD */

const avgVal =
document.getElementById("avgVal");

if(avgVal){

  const avg =
  (
    data.reduce((sum,d)=>sum+d.pm,0)
    / data.length
  ).toFixed(1);

  avgVal.textContent = avg;

  const badge =
  document.getElementById("avgBadge");

  if(avg <= 25){

    badge.textContent = "ดี";
    badge.className = "badge good";

  }
  else if(avg <= 50){

    badge.textContent = "ปานกลาง";
    badge.className = "badge medium";

  }
  else{

    badge.textContent = "อันตราย";
    badge.className = "badge bad";

  }

  const maxData =
  data.reduce((a,b)=>
  a.pm>b.pm ? a : b);

  document.getElementById("maxVal")
  .textContent = maxData.pm;

  document.getElementById("maxProv")
  .textContent = maxData.name;

  const minData =
  data.reduce((a,b)=>
  a.pm<b.pm ? a : b);

  document.getElementById("minVal")
  .textContent = minData.pm;

  document.getElementById("minProv")
  .textContent = minData.name;

}

/* TABLE */

const tableBody =
document.getElementById("tableBody");

if(tableBody){

  tableBody.innerHTML =
  data.map(d=>{

    let status = "";
    let className = "";

    if(d.pm <= 25){

      status = "ดี";
      className = "good";

    }
    else if(d.pm <= 50){

      status = "ปานกลาง";
      className = "medium";

    }
    else{

      status = "อันตราย";
      className = "bad";

    }

    return `

      <tr>

        <td>${d.name}</td>

        <td>${d.pm}</td>

        <td>
          <span class="badge ${className}">
            ${status}
          </span>
        </td>

      </tr>

    `;

  }).join("");

}

/* BAR CHART */

const barChart =
document.getElementById("barChart");

if(barChart){

  new Chart(barChart,{

    type:'bar',

    data:{

      labels:data.map(d=>d.name),

      datasets:[{

        label:'PM2.5',

        data:data.map(d=>d.pm),

        backgroundColor:[
          '#ef4444',
          '#f97316',
          '#22c55e',
          '#3b82f6',
          '#a855f7'
        ]

      }]

    }

  });

}

/* PIE CHART */

const pieChart =
document.getElementById("pieChart");

if(pieChart){

  new Chart(pieChart,{

    type:'pie',

    data:{

      labels:data.map(d=>d.name),

      datasets:[{

        data:data.map(d=>d.pm),

        backgroundColor:[
          '#ef4444',
          '#f97316',
          '#22c55e',
          '#3b82f6',
          '#a855f7'
        ]

      }]

    }

  });

}

/* MAP */

const mapDiv =
document.getElementById("map");

if(mapDiv){

  var map = L.map('map').setView(
    [13.736717,100.523186],
    5
  );

  L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
  ).addTo(map);

  data.forEach(d=>{

    let color = "";

    if(d.pm <= 25){

      color = "green";

    }
    else if(d.pm <= 50){

      color = "orange";

    }
    else{

      color = "red";

    }

    L.circleMarker(
      [d.lat,d.lng],
      {
        radius:15,
        fillColor:color,
        color:"#fff",
        weight:2,
        fillOpacity:0.8
      }
    )

    .addTo(map)

    .bindPopup(`
      <h3>${d.name}</h3>
      <p>ค่าฝุ่น PM2.5 : ${d.pm}</p>
    `);

  });

}
const counters =
document.querySelectorAll(".card h2");

counters.forEach(counter=>{

  let start = 0;

  const end =
  parseInt(counter.innerText);

  const speed = 20;

  const update = ()=>{

    start += 1;

    counter.innerText = start;

    if(start < end){

      setTimeout(update,speed);

    }

  };

  update();

});