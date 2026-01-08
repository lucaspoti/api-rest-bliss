module.exports.getUsers = async (event) => {
  const users = [
    {id: 1, nome: "Sage", email: "sage@valorant.com"},
    {id: 2, nome: "Jett", email: "jett@valorant.com"},
    {id: 3, nome: "Omen", email: "omen@valorant.com"}
  ];

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(users),
  };
};