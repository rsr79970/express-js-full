interface User {
  id: number;
  name: string;
}

function getUser(): Promise<User> {
  return new Promise<User>((resolve, reject) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: "Amirxon",
      });
    }, 2000);
  });
}

getUser()
  .then((user) => {
    console.log(user.id);
    console.log(user.name);
  })
  .catch((error) => {
    console.error(error);
  });

async function showUser() {
  const user = await getUser();
  console.log(user);
}

showUser();
