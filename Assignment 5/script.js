document.addEventListener("DOMContentLoaded", () => {
  const dirTop = document.getElementById("dir-top");
  const dirLeft = document.getElementById("dir-left");
  const dirRight = document.getElementById("dir-right");
  const dirBottom = document.getElementById("dir-bottom");

  const swapTopLeftBtn = document.getElementById("swap-top-left");
  const swapBottomRightBtn = document.getElementById("swap-bottom-right");

  const restartBtn = document.getElementById("restart-btn");
  const updateBtn = document.getElementById("update-btn");

  const inputs = [
    document.getElementById("input-top"),
    document.getElementById("input-left"),
    document.getElementById("input-right"),
    document.getElementById("input-bottom"),
  ];

  const directions = [dirTop, dirLeft, dirRight, dirBottom];

  function swapDirections(first, second) {
    const temp = first.textContent;
    first.textContent = second.textContent;
    second.textContent = temp;
  }

  swapTopLeftBtn.addEventListener("click", () => {
    swapDirections(dirTop, dirLeft);
  });

  swapBottomRightBtn.addEventListener("click", () => {
    swapDirections(dirBottom, dirRight);
  });

  restartBtn.addEventListener("click", () => {
    directions.forEach((dir) => {
      dir.textContent = "";
    });

    inputs.forEach((input) => {
      input.value = "";
      input.disabled = false;
    });

    updateBtn.disabled = false;
    inputs[0].focus();
  });

  updateBtn.addEventListener("click", () => {
    inputs.forEach((input, index) => {
      directions[index].textContent = input.value.trim().toUpperCase();
      input.disabled = true;
    });

    updateBtn.disabled = true;
  });
});