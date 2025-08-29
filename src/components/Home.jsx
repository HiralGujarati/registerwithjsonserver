import React, { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  ListSubheader,
  Button,
} from "@mui/material";

function Home() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const URL = "http://localhost:3000/users";
    let response = await fetch(URL);
    response = await response.json();

    const deletedIds = JSON.parse(localStorage.getItem("deletedUsers")) || [];

    const usersWithFlags = response.map((u) => ({
      ...u,
      deleted: deletedIds.includes(u.id),
    }));

    setUser(usersWithFlags);
  }

  const handleDelete = (id) => {
    const updatedUsers = user.map((u) =>
      u.id === id ? { ...u, deleted: true } : u
    );
    setUser(updatedUsers);

    const deletedIds = JSON.parse(localStorage.getItem("deletedUsers")) || [];
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      localStorage.setItem("deletedUsers", JSON.stringify(deletedIds));
    }

    alert("User removed ....");
  };

  const handleRestoreAll = () => {
    const restoredUsers = user.map((u) => ({ ...u, deleted: false }));
    setUser(restoredUsers);
    localStorage.removeItem("deletedUsers");
    alert("All users restored.");
  };

  return (
    <>
      <Container maxWidth="sm">
        <Button
          variant="outlined"
          color="secondary"
          // sx={{ ml: 110 }}
          onClick={handleRestoreAll}
        >
          Restore All Deleted Users
        </Button>
        <Paper elevation={3} sx={{ padding: 4, mt: 10 }}>
          <Typography variant="h5" color="initial">
            User Data
          </Typography>

          <ListSubheader component="div">
            {user &&
              user
                .filter((item) => !item.deleted)
                .map((item) => (
                  <li key={item.id}>
                    <h4>Name :- {item.fullName}</h4>
                    <h4>Email :- {item.email}</h4>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleDelete(item.id)}
                    >
                      DELETE
                    </Button>
                  </li>
                ))}
          </ListSubheader>
        </Paper>
      </Container>
    </>
  );
}

export default Home;
