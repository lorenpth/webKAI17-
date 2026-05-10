// data.js — Data jadwal kereta
const dataKereta = [
  {
    id: 1,
    nama: "Argo Bromo Anggrek",
    kelas: "Eksekutif",
    dari: "Jakarta",
    tujuan: "Surabaya",
    berangkat: "08:00",
    tiba: "17:30",
    harga: 450000,
    kursiTersedia: 20
  },
  {
    id: 2,
    nama: "Gajayana",
    kelas: "Eksekutif",
    dari: "Jakarta",
    tujuan: "Malang",
    berangkat: "17:00",
    tiba: "07:00",
    harga: 500000,
    kursiTersedia: 15
  },
  {
    id: 3,
    nama: "Lodaya",
    kelas: "Bisnis",
    dari: "Bandung",
    tujuan: "Solo",
    berangkat: "09:00",
    tiba: "14:30",
    harga: 200000,
    kursiTersedia: 30
  },
  {
    id: 4,
    nama: "Progo",
    kelas: "Ekonomi",
    dari: "Jakarta",
    tujuan: "Yogyakarta",
    berangkat: "21:00",
    tiba: "05:30",
    harga: 120000,
    kursiTersedia: 50
  },
  {
    id: 5,
    nama: "Progo",
    kelas: "Eksekutif",
    dari: "Yogyakarta",
    tujuan: "Jakarta",
    berangkat: "08:00",
    tiba: "17:30",
    harga: 500000,
    kursiTersedia: 12
  },
  {
    id: 6,
    nama: "Argo Bromo Anggrek",
    kelas: "Eksekutif",
    dari: "Cirebon",
    tujuan: "Surabaya",
    berangkat: "12:00",
    tiba: "18:00",
    harga: 450000,
    kursiTersedia: 20
  },
  {
  id: 7,
    nama: "Brawijaya",
    kelas: "Bisnis",
    dari: "Malang",
    tujuan: "Cirebon",
    berangkat: "16:00",
    tiba: "01:26",
    harga: 515000,
    kursiTersedia: 18
  },
  {
    id: 8,
    nama: "Tawang Jaya Premium",
    kelas: "Ekonomi",
    dari: "Semarang",
    tujuan: "Banyuwangi",
    berangkat: "08:00",
    tiba: "17:30",
    harga: 350000,
    kursiTersedia: 20
  },
  {
    id: 9,
    nama: "Wijaya Kusuma",
    kelas: "Eksekutif",
    dari: "Yogyakarta",
    tujuan: "Banyuwangi",
    berangkat: "18:20",
    tiba: "05:25",
    harga: 550000,
    kursiTersedia: 10
  },
  {
   id: 10,
    nama: "Argo lawu",
    kelas: "Eksekutif",
    dari: "Jakarta",
    tujuan: "Solo",
    berangkat: "08:30",
    tiba: "20:30",
    harga: 750000,
    kursiTersedia: 16
  },
  {
    id: 11,
    nama: "Argo Muria",
    kelas: "Eksekutif",
    dari: "Jakarta",
    tujuan: "Semarang",
    berangkat: "07:10",
    tiba: "17:10",
    harga: 400000,
    kursiTersedia: 16
  },
  {
    id: 12,
    nama: "Mutiara Timur",
    kelas: "Bisnis",
    dari: "Jakarta",
    tujuan: "Banyumangi",
    berangkat: "21:00",
    tiba: "12:00",
    harga: 550000,
    kursiTersedia: 20
  },
  {
    id: 13,
    nama: "Turangga",
    kelas: "Eksekutif",
    dari: "Bandung",
    tujuan: "Surabaya",
    berangkat: "17:00",
    tiba: "03:00",
    harga: 450000,
    kursiTersedia: 18
  }, 
  {
    id: 14,
    nama: "Malabar",
    kelas: "Ekonomi",
    dari: "Bandung",
    tujuan: "Malang",
    berangkat: "16:30",
    tiba: "04:30",
    harga: 350000,
    kursiTersedia: 30
  },
  { 
    id: 15,
    nama: "Lodaya",
    kelas: "Ekonomi",
    dari: "Bandung",
    tujuan: "Jogja",
    berangkat: "08:00",
    tiba: "20:00",
    harga: 250000,
    kursiTersedia: 30
  },
  { 
    id: 16,
    nama: "Parahyangan",
    kelas: "Eksekutif",
    dari: "Bandung",
    tujuan: "Jakarta",
    berangkat: "05:00",
    tiba: "09:00",
    harga: 150000,
    kursiTersedia: 50
  },
  {
    id: 17,
    nama: "Mutiara Timur",
    kelas: "Eksekutif",
    dari: "Bandung",
    tujuan: "Banyumangi",
    berangkat: "16:00",
    tiba: "21:30",
    harga: 300000,
    kursiTersedia: 14
  },
  {
    id: 18,
    nama: "Harina",
    kelas: "Ekonomi",
    dari: "Bandung",
    tujuan: "Semarang",
    berangkat: "09:00",
    tiba: "15:00",
    harga: 300000,
    kursiTersedia: 40
  },
  {
    id: 19,
    nama: "Penataran",
    kelas: "Ekonomi",
    dari: "Surabaya",
    tujuan: "Malang",
    berangkat: "07:00",
    tiba: "08:00",
    harga: 15000,
    kursiTersedia: 80
  },
  {
    id: 20,
    nama: "Sancaka",
    kelas: "Bisnis",
    dari: "Surabaya",
    tujuan: "Solo",
    berangkat: "07:00",
    tiba: "15:00",
    harga: 180000,
    kursiTersedia: 25
  },
  {
    id: 21,
    nama: "Sancaka",
    kelas: "Bisnis",
    dari: "Surabaya",
    tujuan: "Solo",
    berangkat: "12:00",
    tiba: "15:00",
    harga: 180000,
    kursiTersedia: 25
  },
  {
    id: 22,
    nama: "Sancaka",
    kelas: "Bisnis",
    dari: "Surabaya",
    tujuan: "Jogja",
    berangkat: "09:00",
    tiba: "12:30",
    harga: 250000,
    kursiTersedia: 20
},

{
    id: 23,
    nama: "Bima",
    kelas: "Eksekutif",
    dari: "Surabaya",
    tujuan: "Jakarta",
    berangkat: "17:00",
    tiba: "04:00",
    harga: 750000,
    kursiTersedia: 18
},

{
    id: 24,
    nama: "Mutiara Timur",
    kelas: "Eksekutif",
    dari: "Surabaya",
    tujuan: "Banyuwangi",
    berangkat: "14:00",
    tiba: "15:30",
    harga: 220000,
    kursiTersedia: 30
},

{
    id: 25,
    nama: "Sancaka",
    kelas: "Bisnis",
    dari: "Jogja",
    tujuan: "Surabaya",
    berangkat: "07:00",
    tiba: "12:15",
    harga: 250000,
    kursiTersedia: 24
},

{
    id: 26,
    nama: "Malabar",
    kelas: "Eksekutif",
    dari: "Jogja",
    tujuan: "Malang",
    berangkat: "21:00",
    tiba: "03:00",
    harga: 350000,
    kursiTersedia: 15
},

{
    id: 27,
    nama: "Joglosemarkerto",
    kelas: "Ekonomi",
    dari: "Jogja",
    tujuan: "Solo",
    berangkat: "08:00",
    tiba: "09:15",
    harga: 50000,
    kursiTersedia: 40
},

{
    id: 28,
    nama: "Joglosemarkerto",
    kelas: "Ekonomi",
    dari: "Jogja",
    tujuan: "Semarang",
    berangkat: "07:30",
    tiba: "11:30",
    harga: 90000,
    kursiTersedia: 35
},

{
    id: 29,
    nama: "Malabar",
    kelas: "Eksekutif",
    dari: "Cirebon",
    tujuan: "Malang",
    berangkat: "16:00",
    tiba: "22:30",
    harga: 450000,
    kursiTersedia: 12
},

{
    id: 30,
    nama: "Argo Lawu",
    kelas: "Eksekutif",
    dari: "Cirebon",
    tujuan: "Solo",
    berangkat: "09:00",
    tiba: "14:00",
    harga: 300000,
    kursiTersedia: 20
},

{
    id: 31,
    nama: "Bogowonto",
    kelas: "Ekonomi",
    dari: "Cirebon",
    tujuan: "Jogja",
    berangkat: "23:00",
    tiba: "04:00",
    harga: 200000,
    kursiTersedia: 28
},

{
    id: 32,
    nama: "Cakrabuana",
    kelas: "Eksekutif",
    dari: "Cirebon",
    tujuan: "Jakarta",
    berangkat: "08:00",
    tiba: "10:00",
    harga: 150000,
    kursiTersedia: 26
},

{
    id: 33,
    nama: "Harina",
    kelas: "Eksekutif",
    dari: "Cirebon",
    tujuan: "Semarang",
    berangkat: "12:00",
    tiba: "17:00",
    harga: 220000,
    kursiTersedia: 22
},

{
    id: 34,
    nama: "Mutiara Timur",
    kelas: "Eksekutif",
    dari: "Cirebon",
    tujuan: "Banyuwangi",
    berangkat: "20:00",
    tiba: "08:00",
    harga: 650000,
    kursiTersedia: 10
},

{
    id: 35,
    nama: "Penataran",
    kelas: "Ekonomi",
    dari: "Malang",
    tujuan: "Surabaya",
    berangkat: "06:00",
    tiba: "08:00",
    harga: 30000,
    kursiTersedia: 45
},

{
    id: 36,
    nama: "Matarmaja",
    kelas: "Ekonomi",
    dari: "Malang",
    tujuan: "Solo",
    berangkat: "18:00",
    tiba: "00:00",
    harga: 180000,
    kursiTersedia: 32
},

{
    id: 37,
    nama: "Malabar",
    kelas: "Eksekutif",
    dari: "Malang",
    tujuan: "Jogja",
    berangkat: "07:00",
    tiba: "12:00",
    harga: 320000,
    kursiTersedia: 16
},

{
    id: 38,
    nama: "Gajayana",
    kelas: "Eksekutif",
    dari: "Malang",
    tujuan: "Jakarta",
    berangkat: "12:00",
    tiba: "04:30",
    harga: 800000,
    kursiTersedia: 14
},

{
    id: 39,
    nama: "Majapahit",
    kelas: "Ekonomi",
    dari: "Malang",
    tujuan: "Semarang",
    berangkat: "21:00",
    tiba: "03:30",
    harga: 250000,
    kursiTersedia: 27
},

{
    id: 40,
    nama: "Tawang Alun",
    kelas: "Ekonomi",
    dari: "Malang",
    tujuan: "Banyuwangi",
    berangkat: "08:00",
    tiba: "14:00",
    harga: 100000,
    kursiTersedia: 38
},

{
    id: 41,
    nama: "Argo Bromo Anggrek",
    kelas: "Eksekutif",
    dari: "Semarang",
    tujuan: "Surabaya",
    berangkat: "08:00",
    tiba: "12:30",
    harga: 450000,
    kursiTersedia: 19
},

{
    id: 42,
    nama: "Majapahit",
    kelas: "Ekonomi",
    dari: "Semarang",
    tujuan: "Malang",
    berangkat: "23:00",
    tiba: "04:30",
    harga: 240000,
    kursiTersedia: 31
},

{
    id: 43,
    nama: "Joglosemarkerto",
    kelas: "Ekonomi",
    dari: "Semarang",
    tujuan: "Solo",
    berangkat: "07:00",
    tiba: "09:30",
    harga: 60000,
    kursiTersedia: 36
},

{
    id: 44,
    nama: "Joglosemarkerto",
    kelas: "Ekonomi",
    dari: "Semarang",
    tujuan: "Jogja",
    berangkat: "10:00",
    tiba: "12:30",
    harga: 85000,
    kursiTersedia: 33
},

{
    id: 45,
    nama: "Argo Muria",
    kelas: "Eksekutif",
    dari: "Semarang",
    tujuan: "Jakarta",
    berangkat: "17:00",
    tiba: "22:30",
    harga: 550000,
    kursiTersedia: 17
}
];