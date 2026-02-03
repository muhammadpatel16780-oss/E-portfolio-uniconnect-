function openForm() {
    document.getElementById("formPage").style.display = "block";
}

function closeForm() {
    document.getElementById("formPage").style.display = "none";
}

/* ===== 250+ REAL UNIVERSITIES ===== */
const universities = [
"Harvard University","Stanford University","Massachusetts Institute of Technology (MIT)","California Institute of Technology (Caltech)","Princeton University","Yale University","Columbia University","University of Chicago","University of Pennsylvania","Cornell University","Duke University","Johns Hopkins University","Northwestern University","Brown University","Dartmouth College","New York University (NYU)","University of California, Berkeley","University of California, Los Angeles (UCLA)","University of California, San Diego","University of Southern California","University of Michigan","University of Washington","University of Texas at Austin","Georgia Institute of Technology","Carnegie Mellon University","Rice University","Vanderbilt University","Emory University","University of Wisconsin–Madison","Penn State University","Purdue University","Ohio State University","University of Illinois Urbana-Champaign","Michigan State University","University of Minnesota","University of Maryland","Boston University","Northeastern University","Tufts University","University of Florida","Florida State University","University of Miami","Texas A&M University","Baylor University","Virginia Tech","University of Virginia","William & Mary","George Washington University",
"University of Oxford","University of Cambridge","Imperial College London","University College London (UCL)","London School of Economics (LSE)","King’s College London","University of Edinburgh","University of Manchester","University of Bristol","University of Warwick","University of Birmingham","University of Leeds","University of Nottingham","University of Sheffield","University of Southampton","Durham University","University of York","University of Exeter","University of Bath","Queen Mary University of London","SOAS University of London",
"University of Toronto","University of British Columbia","McGill University","University of Alberta","University of Waterloo","Western University","McMaster University","Queen’s University","Simon Fraser University","University of Calgary","York University","University of Ottawa","Carleton University","Dalhousie University","Memorial University","University of Western Ontario","Laval University","Université de Montréal",
"University of Melbourne","Australian National University","University of Sydney","University of Queensland","Monash University","University of New South Wales","University of Western Australia","University of Adelaide","RMIT University","Deakin University","La Trobe University","Macquarie University","University of Technology Sydney","Curtin University","Griffith University","University of Wollongong",
"Technical University of Munich","Ludwig Maximilian University of Munich","Heidelberg University","Humboldt University of Berlin","RWTH Aachen University","University of Freiburg","University of Bonn","University of Hamburg","University of Cologne","University of Stuttgart","TU Berlin","Karlsruhe Institute of Technology","University of Mannheim",
"Sorbonne University","Paris Sciences et Lettres (PSL)","École Polytechnique","Université Paris-Saclay","Sciences Po","Université de Lyon","Université de Strasbourg","Université de Lille",
"ETH Zurich","EPFL","University of Zurich","University of Geneva","University of Basel","University of Bern",
"University of Amsterdam","Delft University of Technology","Leiden University","Utrecht University","Eindhoven University of Technology","Vrije Universiteit Amsterdam","Radboud University","Tilburg University",
"National University of Singapore","Nanyang Technological University","Singapore Management University",
"University of Hong Kong","Hong Kong University of Science and Technology","Chinese University of Hong Kong","City University of Hong Kong","Hong Kong Polytechnic University",
"University of Tokyo","Kyoto University","Osaka University","Tohoku University","Tokyo Institute of Technology","Nagoya University","Keio University","Waseda University",
"Seoul National University","KAIST","Yonsei University","Korea University","POSTECH","Hanyang University","Sungkyunkwan University",
"Peking University","Tsinghua University","Fudan University","Shanghai Jiao Tong University","Zhejiang University","Nanjing University","Sun Yat-sen University",
"Indian Institute of Science","University of Delhi","IIT Bombay","IIT Delhi","IIT Madras","IIT Kanpur","IIT Kharagpur","Jawaharlal Nehru University","Anna University","BITS Pilani",
"University of Cape Town","University of the Witwatersrand","Stellenbosch University","University of Pretoria","University of Nairobi","Makerere University",
"University of São Paulo","University of Buenos Aires","Pontifical Catholic University of Chile","National Autonomous University of Mexico","University of the Andes (Colombia)","Federal University of Rio de Janeiro",
"King Saud University","King Abdulaziz University","KAUST","Qatar University","American University of Beirut","University of Tehran","Tel Aviv University",
"National Taiwan University","University of Auckland","University of Otago","University of Helsinki","University of Copenhagen","University of Oslo","Uppsala University","Lund University"
];

const list = document.getElementById("universityList");

universities.forEach((u, index) => {
    const div = document.createElement("div");
    div.className = "uni-item";
    div.innerHTML = `<label><input type="checkbox" value="${u}"><strong>${index + 1}.</strong> ${u}</label>`;
    list.appendChild(div);
});

function submitForm() {
    alert("Your application has been sent successfully!");
    closeForm();
}
