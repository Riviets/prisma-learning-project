import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // const user = await prisma.user.create({
  //   data: {
  //     name: "John Doe",
  //     email: "john@gmail.com",
  //   },
  // });
  const users = await prisma.user.findMany({
    include: {
      articles: true,
    },
  });
  // const article = await prisma.article.create({
  //   data: {
  //     title: "John's first article",
  //     body: "This is John's first article",
  //     author: {
  //       connect: {
  //         id: 1,
  //       },
  //     },
  //   },
  // });
  const articles = await prisma.article.findMany();
  // const user = await prisma.user.create({
  //   data: {
  //     name: "Sara Smith",
  //     email: "sara@gmail.com",
  //     articles: {
  //       create: {
  //         title: "Sara's first article",
  //         body: "This is Sara's first article",
  //       },
  //     },
  //   },
  // });
  // const article = await prisma.article.create({
  //   data: {
  //     title: "Sample article",
  //     body: "This is a sample article",
  //     author: {
  //       connect: {
  //         id: 2,
  //       },
  //     },
  //   },
  // });
  // users.forEach((user) => {
  //   if (user.name === "Sara Smith") {
  //     user.articles.forEach((article) => {
  //       console.log(
  //         `Article title: ${article.title}\nArticle body: ${article.body}\n`
  //       );
  //     });
  //   }
  // });
  // const user = await prisma.user.update({
  //   where: {
  //     id: 1,
  //   },
  //   data: {
  //     name: "John Doe Jr.",
  //   },
  // });
  // await prisma.article.delete({
  //   where: {
  //     id: 3,
  //   },
  // });
  // const article = await prisma.article.create({
  //   data: {
  //     title: "How to jump over the fences",
  //     author: {
  //       connect: {
  //         id: 1,
  //       },
  //     },
  //   },
  // });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
  });
