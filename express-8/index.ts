interface GetUserProps {
  id: number;
  name: string;
}

function getObject(callback: (user: GetUserProps) => void) {
  setTimeout(() => {
    callback({
      id: 1,
      name: "Amirxon",
    });
  }, 2000);
}

getObject((user) => {
  console.log(`Foydalanuvchi: ${user}`);
});
