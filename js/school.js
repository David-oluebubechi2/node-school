//ASSIGNMENT 1
import { School2 } from './schoolTypes.js';
class School {
    constructor(name, location, establishedYear) {
        this.name = name;
        this.location = location;
        this.establishedYear = establishedYear;
    }
    getSchoolInfo() {
        return `School Name: ${this.name}, Location: ${this.location}, Established Year: ${this.establishedYear}`;
    }
}
class Model extends School {
    constructor(name, location, establishedYear, department) {
        super(name, location, establishedYear);
        this.department = department;
    }
    getDepartmentInfo() {
        return `Department: ${this.department}`;
    }
    show() {
        return this.getSchoolInfo() + ' and it has a department of ' + this.department;
    }
    async showAsync() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(this.show());
            }, 1000);
        });
    }
}
class Model2 extends School {
    constructor(name, location, establishedYear, department) {
        super(name, location, establishedYear);
        this.department = department;
    }
    getDepartmentInfo() {
        return `Department: ${this.department}`;
    }
    show() {
        return this.getSchoolInfo() + ' and it has a department of ' + this.department;
    }
    async showAsync() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(this.show());
            }, 1000);
        });
    }
}
const school1 = new Model("FUTO", "Owerri", 1980, "Computer Science");
const school2 = new Model2("UNN", "Nsukka", 1970, "Engineering");
console.log(school1.show());
console.log(school2.show());