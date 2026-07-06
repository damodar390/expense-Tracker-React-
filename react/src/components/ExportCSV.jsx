function ExportCSV({ expenses }) {

    function exportData() {

        if (expenses.length === 0) {
            alert("No Expense Found");
            return;
        }

        const headers =
            ["Name","Category","Amount","Date"];

        const rows = expenses.map(expense => [

            expense.expenseName,
            expense.category,
            expense.amount,
            expense.date

        ]);

        let csvContent =

            [headers,...rows]

            .map(row=>row.join(","))

            .join("\n");

        const blob = new Blob(

            [csvContent],

            {type:"text/csv"}

        );

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;

        a.download = "expenses.csv";

        a.click();

        window.URL.revokeObjectURL(url);

    }

    return(

        <button

        className="btn btn-success"

        onClick={exportData}

        >

        Export CSV

        </button>

    );

}

export default ExportCSV;