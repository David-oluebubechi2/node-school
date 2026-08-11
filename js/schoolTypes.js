export class School2 {
    constructor(name, location, department, session) {
        this.name = name;
        this.location = location;
        this.department = department;
        this.session = session;
    }
    present() {
        return 'I have a student from ' + this.name + ' ' + this.location + ' from ' + this.department;
    }
    getSessionInfo() {
        return `Session: ${this.session}`;
    }
}
class Model extends School2 {
    constructor(name, location, department, session, establishedYear) {
        super(name, location, department, session);
        this.establishedYear = establishedYear;
    }
    show() {
        return this.present() + ' and it was established in ' + this.establishedYear;
    }
    async showAsync() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(this.show());
            }, 1000);
        });
    }
}
const school1 = new Model("FUNAAB", "Abeokuta", "Computer Science", "2020/2021", 1980);
console.log(school1.show());
