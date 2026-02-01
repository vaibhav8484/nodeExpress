import { CreateUserDTO } from "./users.types.js";

const getUsers = async () => {
  return [{ id: 1, name: "Vaibhav" }];
};

const createUser = async (data: CreateUserDTO) => {
  return { id: Date.now(), ...data };
};

export default { getUsers, createUser };
