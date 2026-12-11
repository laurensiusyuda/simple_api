import prisma from "../src/prisma.js";

export const findUserByEmail = async (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const findUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      phoneNumber: true,
      isEmailValidate: true,
      userRoleId: true,
      createdAt: true,
    },
  });
};

export const findUserByVerifyToken = async (token) => {
  return prisma.user.findUnique({
    where: { emailVerifyToken: token },
  });
};

export const createUser = async ({
  name,
  email,
  password,
  emailVerifyToken,
  emailVerifyExpiresAt,
}) => {
  return prisma.user.create({
    data: {
      name,
      email,
      password,
      emailVerifyToken,
      emailVerifyExpiresAt,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });
};

export const markEmailVerified = async (id) => {
  return prisma.user.update({
    where: { id },
    data: {
      isEmailValidate: 1,
      emailVerifyToken: null,
      emailVerifyExpiresAt: null,
    },
    select: {
      id: true,
      name: true,
      email: true,
      isEmailValidate: true,
    },
  });
};
