import { faker } from "@faker-js/faker";

export function getDepartments() {
  let departments: Array<string> = [];
  for (let i = 0; i < 40; i++) {
    const dep = faker.commerce.department();
    departments.push(dep);
  }
  return departments;
}
export function getUsers() {
  let users: Array<any> = [];
  for (let i = 0; i < 100; i++) {
    const id = faker.datatype.uuid();
    const firstName = faker.name.firstName();
    const lastName = faker.name.lastName();
    const email = faker.internet.email();
    const birthdate = faker.date.birthdate();
    const sex = faker.name.sexType();
    const avatar = faker.image.avatar();
    const city = faker.address.cityName();
    const dep = faker.commerce.department();
    const activeDate = faker.date.betweens(
      "2010-01-01T00:00:00.000Z",
      "2023-01-01T00:00:00.000Z",
      2
    );
    const desc = faker.lorem.paragraph(6);
    const isWorking = false;
    const user = {
      id,
      firstName,
      lastName,
      email,
      birthdate,
      sex,
      avatar,
      city,
      dep,
      activeDate,
      desc,
      isWorking,
    };
    users.push(user);
  }
  return users;
}
