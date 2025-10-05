// ______________________________________________________________make dynamic middel table_________________________________________________________
document.addEventListener('DOMContentLoaded', function () {
  const addColumnBtn = document.querySelector('.add_option');
  const removeColumnBtn = document.querySelector('.remove_option');
  const addRowBtn = document.querySelector('.add_qustion');
  const table = document.getElementById('middel_table');


  let columnCount = 3;
  const MAX_COLUMNS = 6;
  let rowCount = 1;

  function addNewColumn() {
    if (columnCount >= MAX_COLUMNS) {
      addColumnBtn.disabled = true;
      return;
    }


    const headerRow = table.rows[0];

    const newOptionCell = document.createElement('td');
    const newOptionInput = document.createElement('input');
    newOptionInput.type = 'text';
    newOptionInput.placeholder = 'option' + (columnCount + 1);
    newOptionInput.className = 'option_title';
    newOptionCell.appendChild(newOptionInput);
    headerRow.insertBefore(newOptionCell, headerRow.lastElementChild);

    for (let i = 1; i < table.rows.length; i++) {
      const newRadioCell = document.createElement('td');
      newRadioCell.className = 'check_box_cul';

      const newRadioInput = document.createElement('input');
      newRadioInput.type = 'radio';
      newRadioInput.name = String.fromCharCode(96 + i);
      newRadioInput.style.cssText = 'width: 15px; margin-left: 35px;';

      newRadioCell.appendChild(newRadioInput);
      table.rows[i].insertBefore(newRadioCell, table.rows[i].lastElementChild);
    }

    columnCount++;
    updateButtonStates();
  }

  function removeLastColumn() {
    if (columnCount <= 3) return;

    for (let i = 0; i < table.rows.length; i++) {
      if (table.rows[i].cells.length > columnCount) {
        table.rows[i].deleteCell(columnCount - 1);
      }
    }


    columnCount--;
    addColumnBtn.disabled = false;
    updateButtonStates();
  }


  function addNewRow() {
    const newRow = table.insertRow();

    const removeBtnCell = newRow.insertCell();
    removeBtnCell.className = 'remove_qustion_cul';
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove_qustion';
    removeBtn.textContent = '-';
    removeBtn.style.cssText = 'background-color: #f44336; color: white; border: none; border-radius: 4px; padding: 2px 8px; cursor: pointer;';
    removeBtn.addEventListener('click', function () {
      table.deleteRow(Array.from(table.rows).indexOf(newRow));
      updateRowNumbers();
    });
    removeBtnCell.appendChild(removeBtn);

    const numberCell = newRow.insertCell();
    numberCell.className = 'number_cul';
    const numberP = document.createElement('p');
    numberP.textContent = rowCount + 1;
    numberCell.appendChild(numberP);

    const questionCell = newRow.insertCell();
    questionCell.className = 'input_qustion_cul';
    const questionInput = document.createElement('input');
    questionInput.style.cssText = 'width: 70%;';
    questionInput.type = 'text';
    questionInput.placeholder = 'Sample qustion...?';
    questionCell.appendChild(questionInput);

    for (let i = 0; i < columnCount - 1; i++) {
      const radioCell = newRow.insertCell();
      radioCell.className = 'check_box_cul';
      const radioInput = document.createElement('input');
      radioInput.type = 'radio';
      radioInput.name = String.fromCharCode(97 + rowCount);
      radioInput.style.cssText = 'width: 15px; margin-left: 35px;';
      radioCell.appendChild(radioInput);
    }

    rowCount++;
    updateButtonStates();
  }

  function updateRowNumbers() {
    const rows = Array.from(table.rows).slice(1);
    rows.forEach((row, index) => {
      row.cells[1].querySelector('p').textContent = index + 1;
    });
    rowCount = rows.length;
  }

  function updateButtonStates() {
    removeColumnBtn.disabled = columnCount <= 3;
    addColumnBtn.disabled = columnCount >= MAX_COLUMNS;
  }

  addColumnBtn.addEventListener('click', addNewColumn);
  removeColumnBtn.addEventListener('click', removeLastColumn);
  addRowBtn.addEventListener('click', addNewRow);

  updateButtonStates();
});

// -------------------------------------copy table ---------------------------------------------
document.getElementById('generate_button').addEventListener('click', function () {
  // Extract and validate form inputs
  const formLabels = document.querySelectorAll('.left-form label');
  let formHTML = '<div class="left-form"><h3>Form Data</h3><ul>';
  let hasFilledFormData = false;

  formLabels.forEach(label => {
    const labelTextEl = label.querySelector('.label-text');
    const labelText = labelTextEl ? labelTextEl.textContent.trim() : '';

    const input = label.querySelector('input');
    const value = input ? input.value.trim() : '';
    if (value) {
      formHTML += `<li><strong>${labelText}:</strong> ${value}</li>`;
      hasFilledFormData = true;
    }
  });
  formHTML += '</ul></div>';

  // Get option titles and validate
  const headerRow = document.querySelector('#middel_table tr');
  const optionInputs = headerRow.querySelectorAll('input.option_title');
  const optionTitles = [];

  optionInputs.forEach((opt, index) => {
    const value = opt.value.trim();
    if (value) {
      optionTitles.push({ title: value, index });
    }
  });

  // Extract questions and validate
  const questionRows = document.querySelectorAll('#middel_table tr:not(:first-child)');
  let hasFilledQuestions = false;
  let tableHTML = `
    <div class="middel">
      <h3>Questions Table</h3>
      <table>
        <tr>
          <th>#</th>
          <th>Question</th>
          ${optionTitles.map(obj => `<th>${obj.title}</th>`).join('')}
        </tr>
  `;

  questionRows.forEach((row, index) => {
    const questionInput = row.querySelector('.input_qustion_cul input');
    const question = questionInput?.value.trim();

    if (question) {
      hasFilledQuestions = true;
      const number = row.querySelector('.number_cul')?.innerText || (index + 1);
      const radios = row.querySelectorAll('input[type="radio"]');

      const optionCells = optionTitles.map(({ index }) => {
        const checked = radios[index]?.checked ? 'checked' : '';
        return `<td style="text-align:center;">
                  <input type="radio" name="q${number}" value="${optionTitles[index].title}" ${checked}>
                </td>`;
      }).join('');

      tableHTML += `
        <tr>
          <td>${number}</td>
          <td>${question}</td>
          ${optionCells}
        </tr>
      `;
    }
  });
  // ---------------------------------------------------------------------------
  tableHTML += '</table></div>';

  // Percentage Section (JS)
  const totalQuestions = questionRows.length;
  const optionCounts = new Array(optionTitles.length).fill(0);

  questionRows.forEach((row) => {
    const radios = row.querySelectorAll('input[type="radio"]');
    radios.forEach((radio, idx) => {
      if (radio.checked) optionCounts[idx]++;
    });
  });

  let percentageVisual = `
  <div class="percentage-section">
    <h3>Option Selection Percentages</h3>
`;

  optionTitles.forEach(({ title }, idx) => {
    const count = optionCounts[idx];
    const percent = totalQuestions > 0 ? ((count / totalQuestions) * 100).toFixed(0) : '0';
    percentageVisual += `
    <div class="progress-row">
      <div class="progress-label"><strong>${title}</strong></div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${percent}%;"></div>
      </div>
      <div class="progress-value">${percent}%</div>
    </div>
  `;
  });

  percentageVisual += `</div>`;
  tableHTML += percentageVisual;

  // ---------------------------------------------------------------------------

  // Final validation
  if (optionTitles.length === 0 || !hasFilledQuestions || !hasFilledFormData) {
    alert('Please fill at least one form field, one question, and one option before generating.');
    return;
  }

  // Styles and layout
  const styleBlock = `
    <style>
      body {
        background-color: #f8f9fc;
        margin: 0;
        padding: 60px 0;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        display: flex;
        justify-content: center;
      }

      .paper {
        background-color: white;
        width: 53%;
        padding: 40px 50px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        border-radius: 10px;
        margin-top: 100px;
      }

      h2 {
        color: #333;
        text-align: center;
        margin-top: 0;
      }

      h3 {
        margin-top: 30px;
        color: #444;
        border-bottom: 1px solid #ccc;
        padding-bottom: 6px;
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 10px 0 20px;
      }

      li {
        margin: 8px 0;
        font-size: 17px;
      }

      table {
        border-collapse: collapse;
        width: 100%;
        margin-top: 15px;
        background: white;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        border-radius: 6px;
        overflow: hidden;
      }

      th, td {
        border: 1px solid #e0e0e0;
        padding: 10px 12px;
        font-size: 16px;
      }

      td:nth-child(1), th:nth-child(1) {
        width: 40px;
        text-align: center;
      }

      td:nth-child(2), th:nth-child(2) {
        width: 60%;
        text-align: left;
      }

      td:nth-child(n+3), th:nth-child(n+3) {
        text-align: center;
        white-space: nowrap;
      }

      tr:nth-child(even) td {
        background-color: #fafafa;
      }

      th {
        background-color: #f0f0f5;
        font-weight: 600;
        color: #333;
      }

      input[type="radio"] {
        transform: scale(1.2);
        cursor: pointer;
      }

      .floating-buttons {
        position: fixed;
        bottom: 7%;
        right: 7%;
        display: flex;
        gap: 10px;
        z-index: 999;
      }

      .floating-buttons button {
        background-color: #4A90E2;
        color: white;
        border: none;
        padding: 12px 18px;
        border-radius: 6px;
        font-size: 16px;
        cursor: pointer;
        box-shadow: 0 3px 6px rgba(0,0,0,0.2);
        transition: background 0.3s ease;
      }

      .floating-buttons button:hover {
        background-color: #357ABD;
      }

      @media print {
        body {
          background-color: white !important;
        }

        .paper {
          box-shadow: none !important;
          border-radius: 0 !important;
          padding: 0 !important;
        }

        .floating-buttons {
          display: none !important;
        }
      }
        .percentage-section {
  margin-top: 40px;
  padding: 10px 0;
}

.progress-row {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.progress-label {
  width: 100px;
  font-size: 14px;
}

.progress-track {
  flex: 1;
  height: 16px;
  background-color: #e6ecff;
  border-radius: 10px;
  overflow: hidden;
  margin: 0 10px;
}

.progress-fill {
  height: 100%;
  background-color: #3b82f6;
  border-radius: 10px;
  transition: width 0.4s ease-in-out;
}

.progress-value {
  width: 40px;
  font-size: 14px;
  text-align: right;
}

    </style>
  `;

  const newTabHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Generated Copy</title>
      ${styleBlock}
    </head>
    <body>
      <div class="paper">
        <div class="floating-buttons">
          <button onclick="window.print()">🖨️ Print</button>
          <button onclick="sharePage()">🔗 Share</button>
        </div>

        ${formHTML}
        ${tableHTML}
      </div>

     <script>
        window.onload = function () {
          function updatePercentages() {
            const questionRows = document.querySelectorAll("table tr:not(:first-child):not(:last-child)");
            const optionHeaders = document.querySelectorAll("table tr:first-child th");
            const optionCount = optionHeaders.length - 2;

            const totalQuestions = questionRows.length;
            const optionCounts = new Array(optionCount).fill(0);

            questionRows.forEach((row) => {
              const radios = row.querySelectorAll('input[type="radio"]');
              radios.forEach((radio, idx) => {
                if (radio.checked) optionCounts[idx]++;
              });
            });

            const rows = document.querySelectorAll(".percentage-section .progress-row");
            rows.forEach((row, idx) => {
              const fill = row.querySelector(".progress-fill");
              const value = row.querySelector(".progress-value");
              const percent = totalQuestions > 0 ? ((optionCounts[idx] / totalQuestions) * 100).toFixed(0) : '0';
              fill.style.width = percent + '%';
              value.textContent = percent + '%';
            });
          }

          document.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', updatePercentages);
          });
        };

        function sharePage() {
          alert("⚠️ This page is temporary and has no shareable link.\nPlease print or save it manually.");
        }
      </script>

    </body>
    </html>
  `;

  // Show loading
  document.getElementById("loadingOverlay").style.display = "block";

  setTimeout(() => {
    const newTab = window.open('', '_blank');
    newTab.document.open();
    newTab.document.write(newTabHTML);
    newTab.document.close();

    // Wait for the new tab to fully load, then inject logic-----------LIVE  percentage
    newTab.onload = function () {
      const updatePercentages = () => {
        const questionRows = newTab.document.querySelectorAll("table tr:not(:first-child)");
        const optionHeaders = newTab.document.querySelectorAll("table tr:first-child th");
        const optionCount = optionHeaders.length - 2;

        const totalQuestions = questionRows.length;
        const optionCounts = new Array(optionCount).fill(0);

        questionRows.forEach((row) => {
          const radios = row.querySelectorAll('input[type="radio"]');
          radios.forEach((radio, idx) => {
            if (radio.checked) optionCounts[idx]++;
          });
        });

        const rows = newTab.document.querySelectorAll(".percentage-section .progress-row");
        rows.forEach((row, idx) => {
          const fill = row.querySelector(".progress-fill");
          const value = row.querySelector(".progress-value");
          const percent = totalQuestions > 0 ? ((optionCounts[idx] / totalQuestions) * 100).toFixed(0) : '0';
          fill.style.width = percent + '%';
          value.textContent = percent + '%';
        });
      };

      const radios = newTab.document.querySelectorAll('input[type="radio"]');
      radios.forEach(radio => {
        radio.addEventListener('change', updatePercentages);
      });
    };


    document.getElementById("loadingOverlay").style.display = "none";
  }, 1000);
});

// // -------------------------------------upload file ---------------------------------------------
const uploadBtn = document.getElementById("uploadBtn");
const imageInput = document.getElementById("imageInput");
const loader = document.getElementById("loader");

uploadBtn.addEventListener("click", () => {
  imageInput.click();
});

imageInput.addEventListener("change", async (event) => {
  const files = Array.from(event.target.files);
  if (!files.length) return;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];

    loader.style.display = "block";

    try {
      const imageURL = URL.createObjectURL(file);
      const result = await Tesseract.recognize(imageURL, 'eng', {
        logger: m => console.log(m)
      });

      const words = result.data.words;
      const lines = [];
      const yTolerance = 12;

      words.forEach(word => {
        const y = word.bbox.y0;
        let line = lines.find(line => Math.abs(line.y - y) < yTolerance);
        if (!line) {
          line = { y, words: [] };
          lines.push(line);
        }
        line.words.push(word);
      });

      lines.sort((a, b) => a.y - b.y);

      const yesColX = 470;
      const noColX = 540;

      let aboveText = "";
      let belowText = "";
      let tableStarted = false;
      let tableEnded = false;
      let tableRows = [];

      for (const line of lines) {
        const text = line.words.map(w => w.text).join(" ").toLowerCase();

        if (text.includes("questions table")) {
          tableStarted = true;
          continue;
        }

        const sortedWords = line.words.sort((a, b) => a.bbox.x0 - b.bbox.x0);
        const wordsInLine = sortedWords.map(w => ({
          text: w.text.trim(),
          x: w.bbox.x0
        }));

        if (tableStarted && wordsInLine.length >= 2 && !tableEnded) {
          let number = "";
          let question = "";
          let yesMark = "";
          let noMark = "";

          wordsInLine.forEach(w => {
            if (/^\d+$/.test(w.text) && !number) {
              number = w.text;
            } else if (w.x > noColX) {
              noMark += w.text;
            } else if (w.x > yesColX) {
              yesMark += w.text;
            } else {
              question += w.text + " ";
            }
          });

          if (number && question.trim()) {
            tableRows.push({
              number,
              question: question.trim(),
              yes: yesMark.trim() ? "✔" : "",
              no: noMark.trim() ? "✔" : ""
            });
          }
        } else if (!tableStarted) {
          let lineText = wordsInLine.map(w => w.text).join(" ");
          const match = lineText.match(/^([a-zA-Z]+)\s*([a-zA-Z0-9\s]+)$/);
          if (match) {
            lineText = `${match[1]} : ${match[2]}`;
          }
          aboveText += lineText + "\n";
        } else if (tableStarted && wordsInLine.length < 2) {
          tableEnded = true;
        } else if (tableEnded) {
          let lineText = wordsInLine.map(w => w.text).join(" ");
          const match = lineText.match(/^([a-zA-Z]+)\s*([a-zA-Z0-9\s]+)$/);
          if (match) {
            lineText = `${match[1]} : ${match[2]}`;
          }
          belowText += lineText + "\n";
        }
      }

      const yesCount = tableRows.filter(row => row.yes === "✔").length;
      const noCount = tableRows.filter(row => row.no === "✔").length;
      const totalCount = yesCount + noCount;
      const yesPercent = totalCount > 0 ? Math.round((yesCount / totalCount) * 100) : 0;
      const noPercent = totalCount > 0 ? Math.round((noCount / totalCount) * 100) : 0;

      loader.style.display = "none";

      const newTab = window.open("", `_blank`);
      newTab.document.write(`
        <html>
        <head>
          <title>Page ${i + 1} - Extracted Results</title>
          <style>
            body {
              font-family: 'Segoe UI', sans-serif;
              background: #f8f9fc;
              margin: 0;
              padding: 50px 0;
            }
            .page {
              background: #fff;
              width: 55%;
              margin: 150px auto;
              padding: 40px;
              border-radius: 12px;
              box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
            }
            h3 {
              margin-bottom: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 30px;
              table-layout: fixed;
            }
            th, td {
              padding: 8px 10px;
              border: 1px solid #ccc;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
            }
            th:nth-child(1), td:nth-child(1) {
              width: 40px;
              text-align: center;
            }
            th:nth-child(2), td:nth-child(2) {
              width: 70%;
            }
            th:nth-child(3), td:nth-child(3),
            th:nth-child(4), td:nth-child(4) {
              width: 10%;
              text-align: center;
            }
            .summary {
              margin-bottom: 30px;
            }
            .bar-container {
              display: flex;
              align-items: center;
              margin-bottom: 10px;
            }
            .label {
              width: 60px;
            }
            .bar {
              position: relative;
              flex: 1;
              height: 14px;
              background: #e0e7ff;
              border-radius: 8px;
              overflow: hidden;
              margin: 0 10px;
            }
            .bar-fill {
              height: 100%;
              position: absolute;
              top: 0;
              left: 0;
            }
            .bar-fill.yes {
              background-color: #3b82f6;
            }
            .bar-fill.no {
              background-color: #3b82f6;
            }
            .percent {
              width: 40px;
              text-align: right;
              font-size: 14px;
            }
          </style>
        </head>
        <body>
          <div class="page">
            <h3>Page ${i + 1}</h3>
            <div>${aboveText.replace(/\n/g, "<br>")}</div>

            <table>
              <thead>
                <tr><th>#</th><th>Question</th><th>Yes</th><th>No</th></tr>
              </thead>
              <tbody>
                ${tableRows.map(row => `
                  <tr>
                    <td>${row.number}</td>
                    <td>${row.question}</td>
                    <td>${row.yes}</td>
                    <td>${row.no}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <div class="summary">
              <h3>Summary</h3>

              <div class="bar-container">
                <div class="label">Yes</div>
                <div class="bar">
                  <div class="bar-fill yes" style="width: ${yesPercent}%;"></div>
                </div>
                <div class="percent">${yesPercent}%</div>
              </div>

              <div class="bar-container">
                <div class="label">No</div>
                <div class="bar">
                  <div class="bar-fill no" style="width: ${noPercent}%;"></div>
                </div>
                <div class="percent">${noPercent}%</div>
              </div>
            </div>

            <div>${belowText.replace(/\n/g, "<br>")}</div>
          </div>
        </body>
        </html>
      `);
      newTab.document.close();

    } catch (error) {
      loader.style.display = "none";
      alert(`❌ Failed to extract text from file: ${file.name}`);
      console.error(error);
    }
  }
});
// ----------------------------------------------------------------------slid bar resposive 
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('mobileSidebar');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeSidebar');

hamburger.addEventListener('click', () => {
  sidebar.style.left = '0';
  overlay.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  sidebar.style.left = '-280px';
  overlay.style.display = 'none';
});

overlay.addEventListener('click', () => {
  sidebar.style.left = '-280px';
  overlay.style.display = 'none';
});

//  ---------------------------------------------------------------------------Edite tile of inputs
const modalOverlay = document.getElementById('modalOverlay');
const modalInput = document.getElementById('modalInput');
const modalOk = document.getElementById('modalOk');
const modalCancel = document.getElementById('modalCancel');

let currentLabelTextSpan = null;

document.querySelectorAll('.editable-label').forEach(label => {
  if (label.classList.contains('no-edit')) return; // Skip non-editable

  const labelText = label.querySelector('.label-text');
  const editBtn = label.querySelector('.edit-btn');

  editBtn.addEventListener('click', () => {
    currentLabelTextSpan = labelText;
    modalInput.value = labelText.textContent;
    modalOverlay.style.display = 'flex';
    modalInput.focus();
  });
});


modalOk.addEventListener('click', () => {
  if (currentLabelTextSpan) {
    currentLabelTextSpan.textContent = modalInput.value.trim() || "Label";
    modalOverlay.style.display = 'none';
  }
});

modalCancel.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
});

// Optional: Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modalOverlay.style.display = 'none';
  }
});
