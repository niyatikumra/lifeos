export function getHealth() {
  return fetch("http://127.0.0.1:5000/api/health")
    .then(res => res.json());
}


export function loginUser(data) {
  return fetch("http://127.0.0.1:5000/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((res) => res.json());
}


export const signupUser = async (data) => {
  const res = await fetch("http://127.0.0.1:5000/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};


export const getExpenses = async (query = "") => {

  const token = localStorage.getItem("token");

  const url = query
    ? `http://127.0.0.1:5000/api/expenses?${query}`
    : "http://127.0.0.1:5000/api/expenses";

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};


export const getSummary = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/expenses/summary", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};


export const addExpense = async (data) => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/expenses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};


export const deleteExpense = async (id) => {

  const token = localStorage.getItem("token");

  const res = await fetch(`http://127.0.0.1:5000/api/expenses/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};


export const updateExpense = async (id, data) => {

  const token = localStorage.getItem("token");

  const res = await fetch(`http://127.0.0.1:5000/api/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const addMood = async (data) => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/moods", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};


export const getMoods = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/moods", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const getWeeklyMood = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/moods/weekly", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};



export const getMoodCalendar = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/moods/calendar", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};
export const getTasks = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://127.0.0.1:5000/api/tasks", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};