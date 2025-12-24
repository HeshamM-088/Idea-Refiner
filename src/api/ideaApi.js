const BASE_API = import.meta.env.VITE_API;

export const createIdea = async (idea) => {
  const res = await fetch(`${BASE_API}/api/v1/ideas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ text: idea }),
  });
  return res.json();
};

export const refineIdea = async (id, refinement) => {
  const res = await fetch(`${BASE_API}/api/v1/ideas/${id}/refine`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ refinement }),
  });
  return res.json();
};
