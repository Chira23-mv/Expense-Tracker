$(document).ready(function () {

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    let chart;

    function updateUI() {

        $("#transactionList").empty();

        let income = 0;
        let expense = 0;

        transactions.forEach((transaction, index) => {

            if (transaction.type === "income") {
                income += transaction.amount;
            } else {
                expense += transaction.amount;
            }

            $("#transactionList").append(`
                <li class="${transaction.type}Item">
                    <div>
                        <strong>${transaction.description}</strong>
                        <br>
                        ₹${transaction.amount} (${transaction.type})
                    </div>

                    <button class="deleteBtn" data-index="${index}">
                        Delete
                    </button>
                </li>
            `);

        });

        let balance = income - expense;

        $("#income").text("₹" + income);
        $("#expense").text("₹" + expense);
        $("#balance").text("₹" + balance);

        localStorage.setItem("transactions", JSON.stringify(transactions));

        updateChart(income, expense);
    }

    function updateChart(income, expense) {

        if (chart) {
            chart.destroy();
        }

        const ctx = document.getElementById("expenseChart");

        chart = new Chart(ctx, {

            type: "pie",

            data: {
                labels: ["Income", "Expense"],

                datasets: [{
                    data: [income, expense],

                    backgroundColor: [
                        "#00ff88",
                        "#ff4d4d"
                    ],

                    borderWidth: 2
                }]
            },

            options: {

                responsive: true,

                plugins: {
                    legend: {
                        labels: {
                            color: "black"
                        }
                    }
                }
            }

        });

    }

    $("#addBtn").click(function () {

        let description = $("#description").val().trim();

        let amount = parseFloat($("#amount").val());

        let type = $("#type").val();

        if (description === "" || isNaN(amount) || amount <= 0) {

            alert("Please enter valid details");

            return;
        }

        transactions.push({

            description: description,
            amount: amount,
            type: type

        });

        $("#description").val("");
        $("#amount").val("");

        updateUI();

    });

    $("#transactionList").on("click", ".deleteBtn", function () {

        let index = $(this).data("index");

        transactions.splice(index, 1);

        updateUI();

    });

    updateUI();

});