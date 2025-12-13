class challenge {
  constructor(course, title, description) {
    this.course = course;
    this.title = title;
    this.description = description;
  }
}

let challenges = fetch("./challenges.json")
  .then((data) => data.json())
  .then((data) => data);
