 let total = prompt("Enter total marks:");
    let obtained = prompt("Enter obtained marks:");

    total = parseFloat(total);
    obtained = parseFloat(obtained);

    if (isNaN(total) || isNaN(obtained) || total <= 0) {
      alert("Invalid input. Please enter valid numbers.");
    } else {
      let percent = (obtained / total) * 100;
      alert(`Your percentage is: ${percent.toFixed(2)}%`);
    }