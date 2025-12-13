const searchbox = document.querySelector(".main .courses .search");
const search = document.querySelector(".main .courses .search > input");
const container = document.querySelector(".main .courses .container");
const signin = document.querySelector(".main header .signin");
const loginpage = document.querySelector(".login");
const mainpage = document.querySelector("section.main");
const chalpage = document.querySelector("section.challenge");
const levels = document.querySelectorAll("section.challenge button.level");
const chalhead = document.querySelector("section.challenge .header");
const chalfoot = document.querySelector("section.challenge .footer");
const challogo = document.querySelector("section.challenge .header .logo");
const challback = document.querySelector("section.challenge .header .back");
const levelpage = document.querySelector("section.level1");
fetch("./courses.json")
  .then((res) => {
    return res.json();
  })
  .then((data) => {
    console.log(data);
    function type() {
      for (let i in data) {
        let course = document.createElement("div");
        course.classList.add("card");
        course.name = data[i].title;
        let courseimg = document.createElement("img");
        courseimg.src = data[i].img;
        courseimg.alt = "Course";
        courseimg.classList.add("img");
        let info = document.createElement("div");
        info.classList.add("text");
        let title = document.createElement("p");
        title.innerHTML = `${data[i].title}`;
        title.classList.add("h3");
        info.append(title);
        let childpic = document.createElement("img");
        childpic.src = data[i].kidsPic;
        childpic.classList.add("childPic");
        course.append(info, courseimg, childpic);
        // finaly
        container.append(course);
        console.log(course.name);
        course.style.backgroundImage = `linear-gradient(to bottom right ,${data[i].color2} , ${data[i].color1})`;
        course.onclick = () => {
          mainpage.classList.remove("active");
          chalpage.classList.add("active");
          let childpic2 = childpic.cloneNode(true);
          let courseimg2 = courseimg.cloneNode(true);
          let title2 = title;
          chalfoot.append(childpic2);
          challogo.append(courseimg2, title2);
          for (let j = 0; j < levels.length; j++) {
            const el = levels[j];
            el.style.backgroundColor = data[i].color2;
            fetch("../user.json")
              .then((res) => res.json())
              .then((usrdata) => {
                if (usrdata[0].level[i] == j + 1) {
                  let h = 0;
                  while (h <= j + 1) {
                    levels[h].classList.remove("lock");
                    h++;
                  }
                } else if (j + 1 < levels.length) {
                  levels[j + 1].classList.add("lock");
                }
              });
          }
          chalpage.style.backgroundImage = `linear-gradient(to bottom right ,${data[i].color2} , ${data[i].color1})`;
        };
      }
    }
    type();
  });

search.oninput = function () {
  console.log(search.value);
  for (let i = 0; i < container.children.length; i++) {
    if (
      !container.children[i].name
        .toLowerCase()
        .includes(search.value.toLowerCase())
    ) {
      container.children[i].style.display = "none";
    } else {
      container.children[i].style.display = "flex";
    }
  }
};

signin.onclick = () => {
  loginpage.classList.add("active");
  mainpage.classList.remove("active");
};

challback.onclick = () => {
  window.location.reload();
};

/*
const data = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "salam"],
  datasets: [
    {
      label: "Weekly Sales",
      data: [18, 12, 6, 9, 12, 3, 9, 10],
      backgroundColor: [
        "rgba(255, 26, 104, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(255, 206, 86, 0.2)",
        "rgba(75, 192, 192, 0.2)",
        "rgba(153, 102, 255, 0.2)",
        "rgba(255, 159, 64, 0.2)",
        "rgba(0, 0, 0, 0.2)",
      ],
      borderColor: [
        "rgba(255, 26, 104, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(75, 192, 192, 1)",
        "rgba(153, 102, 255, 1)",
        "rgba(255, 159, 64, 1)",
        "rgba(0, 0, 0, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

// config
const config = {
  type: "radar",
  data,
  options: {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
};

// render init block
const myChart = new Chart(document.getElementById("myChart"), config);

// Instantly assign Chart.js version
const chartVersion = document.getElementById("chartVersion");
chartVersion.innerText = Chart.version;
*/
