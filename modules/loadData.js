
async function loadData(url) {
  const result = { data: [], isLoading: true, error: null };

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Err: ${response.status}`);
    result.data = await response.json();
    result.isLoading = false;
    } catch (err) { result.error = err.message; result.isLoading = false; }
    return result;
}

module.exports = {loadData};
