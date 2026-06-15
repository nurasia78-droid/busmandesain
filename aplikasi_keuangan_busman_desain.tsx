import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Calculator, 
  TrendingUp, 
  TrendingDown, 
  UserCheck, 
  Users, 
  DollarSign, 
  FileSpreadsheet, 
  Plus, 
  Trash2, 
  Edit, 
  CheckCircle, 
  AlertTriangle, 
  Search, 
  Download, 
  Upload,
  RefreshCw,
  Coins
} from 'lucide-react';

// --- INITIAL MOCK DATA FROM UPLOADED CSV ---
const initialOrders = [
  { id: "ORD-001", tanggal: "2026-06-01", customer: "Toko Berkah", produk: "Spanduk Flexi 280g", qty: 3, nilaiOrder: 150000, dp: 50000, sisa: 100000, status: "DP" },
  { id: "ORD-002", tanggal: "2026-06-03", customer: "CV Maju Jaya", produk: "Kartu Nama Matte", qty: 5, nilaiOrder: 250000, dp: 250000, sisa: 0, status: "Lunas" },
  { id: "ORD-003", tanggal: "2026-06-05", customer: "Ahmad", produk: "Stiker Graftac", qty: 10, nilaiOrder: 350000, dp: 150000, sisa: 200000, status: "DP" },
  { id: "ORD-004", tanggal: "2026-06-10", customer: "Riska Salon", produk: "Brosur A4 Premium", qty: 2, nilaiOrder: 400000, dp: 0, sisa: 400000, status: "Belum Bayar" }
];

const initialHpp = [
  { noOrder: "ORD-001", produk: "Spanduk Flexi 280g", biayaBahan: 45000, biayaVendor: 0, ongkir: 10000, lainLain: 5000, totalHpp: 60000 },
  { noOrder: "ORD-002", produk: "Kartu Nama Matte", biayaBahan: 70000, biayaVendor: 30000, ongkir: 0, lainLain: 10000, totalHpp: 110000 },
  { noOrder: "ORD-003", produk: "Stiker Graftac", biayaBahan: 120000, biayaVendor: 0, ongkir: 15000, lainLain: 15000, totalHpp: 150000 },
  { noOrder: "ORD-004", produk: "Brosur A4 Premium", biayaBahan: 100000, biayaVendor: 80000, ongkir: 20000, lainLain: 10000, totalHpp: 210000 }
];

const initialKasMasuk = [
  { tanggal: "2026-06-01", keterangan: "DP Spanduk Toko Berkah (ORD-001)", kategori: "Omzet Penjualan", nominal: 50000 },
  { tanggal: "2026-06-03", keterangan: "Lunas Kartu Nama CV Maju Jaya (ORD-002)", kategori: "Omzet Penjualan", nominal: 250000 },
  { tanggal: "2026-06-05", keterangan: "DP Stiker Graftac Ahmad (ORD-003)", kategori: "Omzet Penjualan", nominal: 150000 }
];

const initialKasKeluar = [
  { tanggal: "2026-06-02", keterangan: "Beli bahan spanduk roll", kategori: "Biaya Bahan Baku", nominal: 45000 },
  { tanggal: "2026-06-03", keterangan: "Cetak mesin finishing kartu nama", kategori: "Biaya Vendor", nominal: 30000 },
  { tanggal: "2026-06-06", keterangan: "Beli tinta cetak DTF", kategori: "Operasional Toko", nominal: 200000 },
  { tanggal: "2026-06-12", keterangan: "Pembayaran listrik & wifi", kategori: "Biaya Bulanan", nominal: 350000 }
];

const initialHutang = [
  { supplier: "Pratama Paper", keterangan: "Sisa nota kertas art paper", totalHutang: 750000, sudahDibayar: 300000, sisaHutang: 450000 },
  { supplier: "Graftac Supplier", keterangan: "Pembelian bahan stiker vinyl", totalHutang: 1200000, sudahDibayar: 800000, sisaHutang: 400000 }
];

const initialHargaCatalog = [
  { produk: "Spanduk Flexi 280g", hpp: 20000, hargaJual: 50000, laba: 30000, margin: 60 },
  { produk: "Kartu Nama Matte", hpp: 22000, hargaJual: 50000, laba: 28000, margin: 56 },
  { produk: "Stiker Graftac", hpp: 15000, hargaJual: 35000, laba: 20000, margin: 57.1 },
  { produk: "Brosur A4 Premium", hpp: 105000, hargaJual: 200000, laba: 95000, margin: 47.5 }
];

export default function App() {
  // State Management
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('busman_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });
  
  const [hpps, setHpps] = useState(() => {
    const saved = localStorage.getItem('busman_hpps');
    return saved ? JSON.parse(saved) : initialHpp;
  });

  const [kasMasuk, setKasMasuk] = useState(() => {
    const saved = localStorage.getItem('busman_kas_masuk');
    return saved ? JSON.parse(saved) : initialKasMasuk;
  });

  const [kasKeluar, setKasKeluar] = useState(() => {
    const saved = localStorage.getItem('busman_kas_keluar');
    return saved ? JSON.parse(saved) : initialKasKeluar;
  });

  const [hutangs, setHutangs] = useState(() => {
    const saved = localStorage.getItem('busman_hutangs');
    return saved ? JSON.parse(saved) : initialHutang;
  });

  const [catalog, setCatalog] = useState(() => {
    const saved = localStorage.getItem('busman_catalog');
    return saved ? JSON.parse(saved) : initialHargaCatalog;
  });

  // Target Tabungan Mesin DTF
  const [targetDTF, setTargetDTF] = useState(() => {
    return Number(localStorage.getItem('busman_target_dtf') || 35000000);
  });
  const [tabunganDTF, setTabunganDTF] = useState(() => {
    return Number(localStorage.getItem('busman_tabungan_dtf') || 12500000);
  });

  // Navigation Active Tab
  const [activeTab, setActiveTab] = useState('dashboard');

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');

  // Form Modals / Forms inputs
  const [newOrder, setNewOrder] = useState({ id: '', customer: '', produk: '', qty: 1, nilaiOrder: 0, dp: 0, status: 'Belum Bayar' });
  const [newHpp, setNewHpp] = useState({ noOrder: '', produk: '', biayaBahan: 0, biayaVendor: 0, ongkir: 0, lainLain: 0 });
  const [newKas, setNewKas] = useState({ tipe: 'Masuk', tanggal: new Date().toISOString().split('T')[0], keterangan: '', kategori: '', nominal: 0 });
  const [newHutangRecord, setNewHutangRecord] = useState({ supplier: '', keterangan: '', totalHutang: 0, sudahDibayar: 0 });
  const [newCatalogItem, setNewCatalogItem] = useState({ produk: '', hpp: 0, hargaJual: 0 });

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('busman_orders', JSON.stringify(orders));
    localStorage.setItem('busman_hpps', JSON.stringify(hpps));
    localStorage.setItem('busman_kas_masuk', JSON.stringify(kasMasuk));
    localStorage.setItem('busman_kas_keluar', JSON.stringify(kasKeluar));
    localStorage.setItem('busman_hutangs', JSON.stringify(hutangs));
    localStorage.setItem('busman_catalog', JSON.stringify(catalog));
    localStorage.setItem('busman_target_dtf', targetDTF.toString());
    localStorage.setItem('busman_tabungan_dtf', tabunganDTF.toString());
  }, [orders, hpps, kasMasuk, kasKeluar, hutangs, catalog, targetDTF, tabunganDTF]);

  // Sync / Reset Data Helper
  const handleResetData = () => {
    if (window.confirm("Apakah Anda yakin ingin menyetel ulang data ke data bawaan awal?")) {
      setOrders(initialOrders);
      setHpps(initialHpp);
      setKasMasuk(initialKasMasuk);
      setKasKeluar(initialKasKeluar);
      setHutangs(initialHutang);
      setCatalog(initialHargaCatalog);
      setTargetDTF(35000000);
      setTabunganDTF(12500000);
    }
  };

  // Auto Calculations (Derived States)
  const totalOmzet = orders.reduce((acc, curr) => acc + Number(curr.nilaiOrder), 0);
  const totalKasMasukNominal = kasMasuk.reduce((acc, curr) => acc + Number(curr.nominal), 0);
  const totalKasKeluarNominal = kasKeluar.reduce((acc, curr) => acc + Number(curr.nominal), 0);
  const totalHppSemua = hpps.reduce((acc, curr) => acc + (Number(curr.biayaBahan) + Number(curr.biayaVendor) + Number(curr.ongkir) + Number(curr.lainLain)), 0);
  
  // Piutang Auto Derived from Orders
  const listPiutang = orders
    .filter(order => Number(order.sisa) > 0)
    .map(order => ({
      customer: order.customer,
      noOrder: order.id,
      totalTagihan: order.nilaiOrder,
      sudahDibayar: order.dp,
      sisaPiutang: order.sisa
    }));

  const totalPiutang = listPiutang.reduce((acc, curr) => acc + Number(curr.sisaPiutang), 0);
  const totalHutangSisa = hutangs.reduce((acc, curr) => acc + (Number(curr.totalHutang) - Number(curr.sudahDibayar)), 0);
  
  // Real Profit and Loss (Kas Masuk - Kas Keluar)
  const labaBersihReal = totalKasMasukNominal - totalKasKeluarNominal;
  
  // Margin Rata-rata
  const averageMargin = catalog.length > 0 
    ? (catalog.reduce((acc, curr) => acc + Number(curr.margin), 0) / catalog.length).toFixed(1) 
    : 0;

  // Form Handlers
  const handleAddOrder = (e) => {
    e.preventDefault();
    const orderId = newOrder.id || `ORD-${String(orders.length + 1).padStart(3, '0')}`;
    const sisa = Number(newOrder.nilaiOrder) - Number(newOrder.dp);
    const calculatedStatus = sisa <= 0 ? 'Lunas' : (Number(newOrder.dp) > 0 ? 'DP' : 'Belum Bayar');
    
    const addedOrder = {
      ...newOrder,
      id: orderId,
      sisa: sisa,
      status: calculatedStatus,
      tanggal: new Date().toISOString().split('T')[0]
    };

    setOrders([addedOrder, ...orders]);

    // Auto-create HPP template for this order
    const matchedProduct = catalog.find(item => item.produk === newOrder.produk);
    const estimatedHpp = matchedProduct ? matchedProduct.hpp * Number(newOrder.qty) : 0;
    
    const addedHpp = {
      noOrder: orderId,
      produk: newOrder.produk,
      biayaBahan: estimatedHpp,
      biayaVendor: 0,
      ongkir: 0,
      lainLain: 0,
      totalHpp: estimatedHpp
    };
    setHpps([addedHpp, ...hpps]);

    // If DP paid, auto log in Kas Masuk
    if (Number(newOrder.dp) > 0) {
      setKasMasuk([
        {
          tanggal: new Date().toISOString().split('T')[0],
          keterangan: `DP/Bayar Order ${orderId} - ${newOrder.customer}`,
          kategori: "Omzet Penjualan",
          nominal: Number(newOrder.dp)
        },
        ...kasMasuk
      ]);
    }

    // Reset Form
    setNewOrder({ id: '', customer: '', produk: '', qty: 1, nilaiOrder: 0, dp: 0, status: 'Belum Bayar' });
  };

  const handleAddHpp = (e) => {
    e.preventDefault();
    const total = Number(newHpp.biayaBahan) + Number(newHpp.biayaVendor) + Number(newHpp.ongkir) + Number(newHpp.lainLain);
    const updatedHpps = hpps.map(h => {
      if (h.noOrder === newHpp.noOrder) {
        return { ...h, ...newHpp, totalHpp: total };
      }
      return h;
    });

    // Check if it's a new or existing
    if (!hpps.some(h => h.noOrder === newHpp.noOrder)) {
      setHpps([{ ...newHpp, totalHpp: total }, ...hpps]);
    } else {
      setHpps(updatedHpps);
    }

    // Also auto-log to Kas Keluar (estimasi biaya bahan/vendor langsung)
    if (total > 0) {
      setKasKeluar([
        {
          tanggal: new Date().toISOString().split('T')[0],
          keterangan: `Biaya Produksi ${newHpp.noOrder} (${newHpp.produk})`,
          kategori: "Biaya Bahan Baku",
          nominal: total
        },
        ...kasKeluar
      ]);
    }

    setNewHpp({ noOrder: '', produk: '', biayaBahan: 0, biayaVendor: 0, ongkir: 0, lainLain: 0 });
  };

  const handleAddKas = (e) => {
    e.preventDefault();
    const kasItem = {
      tanggal: newKas.tanggal,
      keterangan: newKas.keterangan,
      kategori: newKas.kategori,
      nominal: Number(newKas.nominal)
    };

    if (newKas.tipe === 'Masuk') {
      setKasMasuk([kasItem, ...kasMasuk]);
    } else {
      setKasKeluar([kasItem, ...kasKeluar]);
    }

    setNewKas({ tipe: 'Masuk', tanggal: new Date().toISOString().split('T')[0], keterangan: '', kategori: '', nominal: 0 });
  };

  const handleAddHutang = (e) => {
    e.preventDefault();
    const sisa = Number(newHutangRecord.totalHutang) - Number(newHutangRecord.sudahDibayar);
    const item = {
      ...newHutangRecord,
      sisaHutang: sisa
    };
    setHutangs([item, ...hutangs]);
    setNewHutangRecord({ supplier: '', keterangan: '', totalHutang: 0, sudahDibayar: 0 });
  };

  const handleAddCatalog = (e) => {
    e.preventDefault();
    const laba = Number(newCatalogItem.hargaJual) - Number(newCatalogItem.hpp);
    const margin = Number(newCatalogItem.hargaJual) > 0 ? ((laba / Number(newCatalogItem.hargaJual)) * 100).toFixed(1) : 0;
    
    setCatalog([
      {
        produk: newCatalogItem.produk,
        hpp: Number(newCatalogItem.hpp),
        hargaJual: Number(newCatalogItem.hargaJual),
        laba: laba,
        margin: Number(margin)
      },
      ...catalog
    ]);
    setNewCatalogItem({ produk: '', hpp: 0, hargaJual: 0 });
  };

  // Settle Piutang (Mark as paid)
  const handleSettlePiutang = (orderId) => {
    const updated = orders.map(order => {
      if (order.id === orderId) {
        // Log sisa bayar ke Kas Masuk
        setKasMasuk([
          {
            tanggal: new Date().toISOString().split('T')[0],
            keterangan: `Pelunasan Order ${order.id} - ${order.customer}`,
            kategori: "Omzet Penjualan",
            nominal: Number(order.sisa)
          },
          ...kasMasuk
        ]);

        return {
          ...order,
          dp: order.nilaiOrder,
          sisa: 0,
          status: 'Lunas'
        };
      }
      return order;
    });
    setOrders(updated);
  };

  // Settle Hutang
  const handleSettleHutang = (index, nominalBayar) => {
    const nominal = Number(nominalBayar);
    if (isNaN(nominal) || nominal <= 0) return;

    const updated = hutangs.map((item, idx) => {
      if (idx === index) {
        const baruDibayar = Number(item.sudahDibayar) + nominal;
        const sisa = Number(item.totalHutang) - baruDibayar;

        // Log to Kas Keluar
        setKasKeluar([
          {
            tanggal: new Date().toISOString().split('T')[0],
            keterangan: `Bayar Hutang Supplier: ${item.supplier}`,
            kategori: "Bayar Hutang",
            nominal: nominal
          },
          ...kasKeluar
        ]);

        return {
          ...item,
          sudahDibayar: baruDibayar,
          sisaHutang: sisa < 0 ? 0 : sisa
        };
      }
      return item;
    });
    setHutangs(updated);
  };

  // Delete Action Helpers
  const handleDeleteOrder = (id) => {
    if (confirm("Hapus order ini? Ini juga akan menghapus data HPP terkait.")) {
      setOrders(orders.filter(o => o.id !== id));
      setHpps(hpps.filter(h => h.noOrder !== id));
    }
  };

  const handleDeleteKasMasuk = (index) => {
    if (confirm("Hapus transaksi kas masuk ini?")) {
      setKasMasuk(kasMasuk.filter((_, idx) => idx !== index));
    }
  };

  const handleDeleteKasKeluar = (index) => {
    if (confirm("Hapus transaksi kas keluar ini?")) {
      setKasKeluar(kasKeluar.filter((_, idx) => idx !== index));
    }
  };

  const handleDeleteCatalog = (produk) => {
    if (confirm("Hapus produk dari katalog harga?")) {
      setCatalog(catalog.filter(c => c.produk !== produk));
    }
  };

  const handleDeleteHutang = (index) => {
    if (confirm("Hapus data hutang ini?")) {
      setHutangs(hutangs.filter((_, idx) => idx !== index));
    }
  };

  // EXPORT TO EXCEL COMPATIBLE CSV
  const exportToCSV = (dataType) => {
    let headers = '';
    let rows = [];
    let filename = `Busman_Desain_${dataType}.csv`;

    if (dataType === 'Order') {
      headers = 'No Order,Tanggal,Customer,Produk,Qty,Nilai Order,DP,Sisa,Status\n';
      rows = orders.map(o => `"${o.id}","${o.tanggal}","${o.customer}","${o.produk}",${o.qty},${o.nilaiOrder},${o.dp},${o.sisa},"${o.status}"`);
    } else if (dataType === 'HPP_Produksi') {
      headers = 'No Order,Produk,Biaya Bahan,Biaya Vendor,Ongkir,Lain-lain,Total HPP\n';
      rows = hpps.map(h => `"${h.noOrder}","${h.produk}",${h.biayaBahan},${h.biayaVendor},${h.ongkir},${h.lainLain},${h.totalHpp}`);
    } else if (dataType === 'Kas_Masuk') {
      headers = 'Tanggal,Keterangan,Kategori,Nominal\n';
      rows = kasMasuk.map(k => `"${k.tanggal}","${k.keterangan}","${k.kategori}",${k.nominal}`);
    } else if (dataType === 'Kas_Keluar') {
      headers = 'Tanggal,Keterangan,Kategori,Nominal\n';
      rows = kasKeluar.map(k => `"${k.tanggal}","${k.keterangan}","${k.kategori}",${k.nominal}`);
    } else if (dataType === 'Harga_Margin') {
      headers = 'Produk,HPP,Harga Jual,Laba,Margin %\n';
      rows = catalog.map(c => `"${c.produk}",${c.hpp},${c.hargaJual},${c.laba},${c.margin}`);
    }

    const csvContent = "data:text/csv;charset=utf-8," + headers + rows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Convert numbers to Rupiah format
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      
      {/* HEADER BAR */}
      <header className="bg-slate-800 border-b border-slate-700 py-4 px-6 flex flex-wrap justify-between items-center gap-4 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-md shadow-indigo-900/40">
            BD
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Busman Desain <span className="text-xs bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30">Web App Keuangan</span>
            </h1>
            <p className="text-xs text-slate-400">Sistem Pencatatan Finansial & Operasional Cetak Mandiri</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleResetData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium transition"
            title="Setel ulang ke data contoh bawaan"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Data
          </button>
          
          <div className="text-xs bg-slate-700/60 text-slate-300 px-3 py-2 rounded-lg border border-slate-600/50 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Database Excel Terhubung (Lokal)
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-64 bg-slate-800/80 border-r border-slate-700 p-4 flex flex-col gap-2">
          <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 px-3 mb-1">Navigasi Utama</p>
          
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </button>

          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'orders' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
          >
            <ShoppingCart className="w-4 h-4" /> Manajemen Order & HPP
          </button>

          <button 
            onClick={() => setActiveTab('kas')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'kas' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
          >
            <Coins className="w-4 h-4" /> Kas Masuk & Keluar
          </button>

          <button 
            onClick={() => setActiveTab('piutang-hutang')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'piutang-hutang' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
          >
            <Users className="w-4 h-4" /> Piutang & Hutang Supplier
          </button>

          <button 
            onClick={() => setActiveTab('catalog')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'catalog' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
          >
            <Calculator className="w-4 h-4" /> Harga & Margin Produk
          </button>

          <button 
            onClick={() => setActiveTab('laba-rugi')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'laba-rugi' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
          >
            <FileSpreadsheet className="w-4 h-4" /> Laporan Laba Rugi
          </button>

          <div className="mt-8 border-t border-slate-700 pt-6">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 px-3 mb-3">Sync Excel / Ekspor</p>
            <div className="flex flex-col gap-1.5">
              <button 
                onClick={() => exportToCSV('Order')}
                className="w-full text-left flex items-center justify-between text-xs text-slate-400 hover:text-emerald-400 py-1.5 px-3 rounded hover:bg-slate-700/30 transition"
              >
                <span>Ekspor Order.csv</span>
                <Download className="w-3 h-3" />
              </button>
              <button 
                onClick={() => exportToCSV('HPP_Produksi')}
                className="w-full text-left flex items-center justify-between text-xs text-slate-400 hover:text-emerald-400 py-1.5 px-3 rounded hover:bg-slate-700/30 transition"
              >
                <span>Ekspor HPP.csv</span>
                <Download className="w-3 h-3" />
              </button>
              <button 
                onClick={() => exportToCSV('Kas_Masuk')}
                className="w-full text-left flex items-center justify-between text-xs text-slate-400 hover:text-emerald-400 py-1.5 px-3 rounded hover:bg-slate-700/30 transition"
              >
                <span>Ekspor Kas Masuk.csv</span>
                <Download className="w-3 h-3" />
              </button>
              <button 
                onClick={() => exportToCSV('Kas_Keluar')}
                className="w-full text-left flex items-center justify-between text-xs text-slate-400 hover:text-emerald-400 py-1.5 px-3 rounded hover:bg-slate-700/30 transition"
              >
                <span>Ekspor Kas Keluar.csv</span>
                <Download className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-slate-700 text-center text-[10px] text-slate-500">
            Busman Desain v1.0.0
          </div>
        </aside>

        {/* MAIN DISPLAY AREA */}
        <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* SEARCH BAR FOR GLOBAL FILTER */}
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h2>
              <p className="text-xs text-slate-400">Pantau dan kelola laporan keuangan Busman Desain Anda.</p>
            </div>
            
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Cari data..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition"
              />
            </div>
          </div>

          {/* ==================== TAB 1: DASHBOARD ==================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* METRIC CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-gradient-to-br from-slate-800 to-indigo-950 p-5 rounded-xl border border-indigo-500/20 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-3 top-3 w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Nilai Order (Omzet)</p>
                  <p className="text-2xl font-bold text-white mt-2">{formatRupiah(totalOmzet)}</p>
                  <div className="mt-3 text-xs text-indigo-300">
                    Dari total <span className="font-semibold text-white">{orders.length}</span> kontrak order jasa & cetak
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-800 to-emerald-950 p-5 rounded-xl border border-emerald-500/20 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-3 top-3 w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Laba Bersih Real (Kas)</p>
                  <p className={`text-2xl font-bold mt-2 ${labaBersihReal >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {formatRupiah(labaBersihReal)}
                  </p>
                  <div className="mt-3 text-xs text-emerald-300">
                    Kas Masuk - Kas Keluar Aktual
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-800 to-rose-950 p-5 rounded-xl border border-rose-500/20 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-3 top-3 w-10 h-10 bg-rose-500/10 rounded-lg flex items-center justify-center text-rose-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Piutang Customer</p>
                  <p className="text-2xl font-bold text-rose-400 mt-2">{formatRupiah(totalPiutang)}</p>
                  <div className="mt-3 text-xs text-rose-300">
                    Terdapat <span className="font-semibold text-white">{listPiutang.length}</span> tagihan jatuh tempo / DP
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-800 to-amber-950 p-5 rounded-xl border border-amber-500/20 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-3 top-3 w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-400">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hutang ke Supplier</p>
                  <p className="text-2xl font-bold text-amber-400 mt-2">{formatRupiah(totalHutangSisa)}</p>
                  <div className="mt-3 text-xs text-amber-300">
                    Sisa kewajiban bahan baku cetak
                  </div>
                </div>

              </div>

              {/* TARGET TABUNGAN MESIN DTF (FROM DASHBOARD FILE) */}
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                  <div>
                    <h3 className="text-md font-bold text-white flex items-center gap-2">
                      <Coins className="text-yellow-400" /> Progres Tabungan Target Mesin DTF Baru
                    </h3>
                    <p className="text-xs text-slate-400">Kelola target dana darurat atau pembelian mesin produksi masa depan.</p>
                  </div>
                  
                  {/* EDIT TARGETS FORM (INLINE) */}
                  <div className="flex gap-2 w-full md:w-auto">
                    <div className="flex-1 md:w-36">
                      <label className="block text-[10px] text-slate-400">Dana Terkumpul</label>
                      <input 
                        type="number" 
                        value={tabunganDTF} 
                        onChange={(e) => setTabunganDTF(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs"
                      />
                    </div>
                    <div className="flex-1 md:w-36">
                      <label className="block text-[10px] text-slate-400">Target Mesin DTF</label>
                      <input 
                        type="number" 
                        value={targetDTF} 
                        onChange={(e) => setTargetDTF(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between text-xs">
                    <div>
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-yellow-400 bg-yellow-400/15">
                        Progres Tabungan
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-yellow-400">
                        {((tabunganDTF / (targetDTF || 1)) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="overflow-hidden h-3 text-xs flex rounded-full bg-slate-700">
                    <div 
                      style={{ width: `${Math.min((tabunganDTF / (targetDTF || 1)) * 100, 100)}%` }} 
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-yellow-500 to-amber-500 transition-all duration-500"
                    ></div>
                  </div>
                  
                  <div className="flex justify-between items-center mt-3 text-xs text-slate-400">
                    <span>Terkumpul: <strong>{formatRupiah(tabunganDTF)}</strong></span>
                    <span>Target Mesin: <strong>{formatRupiah(targetDTF)}</strong></span>
                  </div>
                </div>
              </div>

              {/* TWO COLUMN GRID FOR QUICK LISTS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* LATEST TRANSACTIONS & CASH FLOW */}
                <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <TrendingUp className="text-emerald-400 w-4 h-4" /> Aliran Kas Masuk Terbaru
                    </h3>
                    <button onClick={() => setActiveTab('kas')} className="text-xs text-indigo-400 hover:underline">Lihat Semua</button>
                  </div>
                  <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px]">
                    {kasMasuk.slice(0, 5).map((km, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-slate-900/60 rounded-lg border border-slate-700/50">
                        <div>
                          <p className="text-xs font-semibold text-slate-200">{km.keterangan}</p>
                          <p className="text-[10px] text-slate-500">{km.tanggal} • {km.kategori}</p>
                        </div>
                        <span className="text-xs font-bold text-emerald-400">+{formatRupiah(km.nominal)}</span>
                      </div>
                    ))}
                    {kasMasuk.length === 0 && (
                      <p className="text-xs text-slate-500 text-center py-6">Belum ada kas masuk tercatat.</p>
                    )}
                  </div>
                </div>

                <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <TrendingDown className="text-rose-400 w-4 h-4" /> Aliran Kas Keluar Terbaru
                    </h3>
                    <button onClick={() => setActiveTab('kas')} className="text-xs text-indigo-400 hover:underline">Lihat Semua</button>
                  </div>
                  <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px]">
                    {kasKeluar.slice(0, 5).map((kk, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-slate-900/60 rounded-lg border border-slate-700/50">
                        <div>
                          <p className="text-xs font-semibold text-slate-200">{kk.keterangan}</p>
                          <p className="text-[10px] text-slate-500">{kk.tanggal} • {kk.kategori}</p>
                        </div>
                        <span className="text-xs font-bold text-rose-400">-{formatRupiah(kk.nominal)}</span>
                      </div>
                    ))}
                    {kasKeluar.length === 0 && (
                      <p className="text-xs text-slate-500 text-center py-6">Belum ada kas keluar tercatat.</p>
                    )}
                  </div>
                </div>

              </div>

              {/* PRODUCTS MARGIN QUICK GLANCE */}
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-white">Visualisasi Margin Produk Terlaris</h3>
                  <span className="text-xs text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">Rata-rata Margin: {averageMargin}%</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {catalog.slice(0, 4).map((c, i) => (
                    <div key={i} className="bg-slate-900/60 p-4 rounded-lg border border-slate-700/50">
                      <p className="text-xs font-semibold text-slate-300 truncate">{c.produk}</p>
                      <div className="mt-2 flex justify-between items-baseline">
                        <span className="text-lg font-bold text-white">{formatRupiah(c.hargaJual)}</span>
                        <span className="text-xs text-emerald-400 font-medium">{c.margin}% Margin</span>
                      </div>
                      <div className="mt-2 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div style={{ width: `${c.margin}%` }} className="bg-indigo-500 h-full"></div>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">Estimasi Laba/pcs: {formatRupiah(c.laba)}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 2: ORDERS & HPP ==================== */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              
              {/* ORDER FORM & QUICK HPP ADD */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* TAMBAH ORDER BARU */}
                <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Plus className="text-indigo-400" /> Input Order Masuk Baru
                  </h3>
                  <form onSubmit={handleAddOrder} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">No Order (Opsional)</label>
                        <input 
                          type="text" 
                          placeholder="cth: ORD-005"
                          value={newOrder.id}
                          onChange={(e) => setNewOrder({ ...newOrder, id: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Nama Customer</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Nama Klien"
                          value={newOrder.customer}
                          onChange={(e) => setNewOrder({ ...newOrder, customer: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Pilih Produk</label>
                        <select 
                          value={newOrder.produk}
                          onChange={(e) => {
                            const selectedProd = catalog.find(item => item.produk === e.target.value);
                            setNewOrder({ 
                              ...newOrder, 
                              produk: e.target.value,
                              nilaiOrder: selectedProd ? selectedProd.hargaJual * newOrder.qty : 0 
                            });
                          }}
                          required
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-300"
                        >
                          <option value="">-- Pilih Produk --</option>
                          {catalog.map((c, idx) => (
                            <option key={idx} value={c.produk}>{c.produk} ({formatRupiah(c.hargaJual)})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Quantity (Qty)</label>
                        <input 
                          type="number" 
                          min="1"
                          required
                          value={newOrder.qty}
                          onChange={(e) => {
                            const qtyVal = Number(e.target.value);
                            const selectedProd = catalog.find(item => item.produk === newOrder.produk);
                            setNewOrder({ 
                              ...newOrder, 
                              qty: qtyVal,
                              nilaiOrder: selectedProd ? selectedProd.hargaJual * qtyVal : newOrder.nilaiOrder
                            });
                          }}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Nilai Total Order (IDR)</label>
                        <input 
                          type="number" 
                          required
                          value={newOrder.nilaiOrder}
                          onChange={(e) => setNewOrder({ ...newOrder, nilaiOrder: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Uang Muka / DP (IDR)</label>
                        <input 
                          type="number" 
                          value={newOrder.dp}
                          onChange={(e) => setNewOrder({ ...newOrder, dp: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition shadow-md shadow-indigo-950 mt-2"
                    >
                      Simpan Order Baru
                    </button>
                  </form>
                </div>

                {/* SESUAIKAN RINCIAN ESTIMASI HPP PRODUKSI */}
                <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Calculator className="text-emerald-400" /> Sesuaikan Rincian HPP Produksi
                  </h3>
                  <form onSubmit={handleAddHpp} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Pilih No Order</label>
                        <select 
                          value={newHpp.noOrder}
                          onChange={(e) => {
                            const ord = orders.find(o => o.id === e.target.value);
                            const existHpp = hpps.find(h => h.noOrder === e.target.value);
                            if (existHpp) {
                              setNewHpp(existHpp);
                            } else {
                              setNewHpp({
                                noOrder: e.target.value,
                                produk: ord ? ord.produk : '',
                                biayaBahan: 0,
                                biayaVendor: 0,
                                ongkir: 0,
                                lainLain: 0
                              });
                            }
                          }}
                          required
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-300"
                        >
                          <option value="">-- No Order --</option>
                          {orders.map((o, idx) => (
                            <option key={idx} value={o.id}>{o.id} - {o.customer}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Nama Produk</label>
                        <input 
                          type="text" 
                          readOnly
                          value={newHpp.produk}
                          className="w-full bg-slate-800 border border-slate-700 text-slate-500 rounded-lg px-3 py-2 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Biaya Bahan Baku (IDR)</label>
                        <input 
                          type="number" 
                          value={newHpp.biayaBahan}
                          onChange={(e) => setNewHpp({ ...newHpp, biayaBahan: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Biaya Jasa Vendor (IDR)</label>
                        <input 
                          type="number" 
                          value={newHpp.biayaVendor}
                          onChange={(e) => setNewHpp({ ...newHpp, biayaVendor: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Biaya Ongkos Kirim (IDR)</label>
                        <input 
                          type="number" 
                          value={newHpp.ongkir}
                          onChange={(e) => setNewHpp({ ...newHpp, ongkir: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Lain-lain / Finishing (IDR)</label>
                        <input 
                          type="number" 
                          value={newHpp.lainLain}
                          onChange={(e) => setNewHpp({ ...newHpp, lainLain: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition shadow-md shadow-emerald-950 mt-2"
                    >
                      Update & Simpan HPP Produksi
                    </button>
                  </form>
                </div>

              </div>

              {/* TABLE: ORDER LIST & HPP SUMMARY */}
              <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white">Daftar Order Aktif & Rekapitulasi HPP</h3>
                  <span className="text-xs text-slate-400">Menampilkan {orders.length} transaksi</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">No Order</th>
                        <th className="py-3 px-4">Tanggal</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Produk / Qty</th>
                        <th className="py-3 px-4 text-right">Nilai Jual</th>
                        <th className="py-3 px-4 text-right">HPP Produksi</th>
                        <th className="py-3 px-4 text-right">Margin / Profit</th>
                        <th className="py-3 px-4 text-center">Status</th>
                        <th className="py-3 px-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {orders
                        .filter(o => o.customer.toLowerCase().includes(searchTerm.toLowerCase()) || o.produk.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map((o) => {
                          // Find corresponding HPP
                          const correspondingHpp = hpps.find(h => h.noOrder === o.id) || { totalHpp: 0 };
                          const hppVal = Number(correspondingHpp.totalHpp) || 0;
                          const profit = Number(o.nilaiOrder) - hppVal;
                          const profitPct = o.nilaiOrder > 0 ? ((profit / o.nilaiOrder) * 100).toFixed(0) : 0;

                          return (
                            <tr key={o.id} className="hover:bg-slate-750 transition">
                              <td className="py-3 px-4 font-bold text-indigo-400">{o.id}</td>
                              <td className="py-3 px-4">{o.tanggal}</td>
                              <td className="py-3 px-4 font-medium text-white">{o.customer}</td>
                              <td className="py-3 px-4">
                                <div>{o.produk}</div>
                                <span className="text-[10px] text-slate-500">Qty: {o.qty} pcs</span>
                              </td>
                              <td className="py-3 px-4 text-right font-semibold text-white">{formatRupiah(o.nilaiOrder)}</td>
                              <td className="py-3 px-4 text-right text-amber-400">{formatRupiah(hppVal)}</td>
                              <td className="py-3 px-4 text-right">
                                <div className="text-emerald-400 font-bold">{formatRupiah(profit)}</div>
                                <span className="text-[10px] text-slate-500">Margin: {profitPct}%</span>
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span className={`inline-flex px-2 py-1 text-[10px] leading-5 font-semibold rounded-full ${
                                  o.status === 'Lunas' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                  o.status === 'DP' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 
                                  'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                }`}>
                                  {o.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex justify-center gap-1.5">
                                  {o.status !== 'Lunas' && (
                                    <button 
                                      onClick={() => handleSettlePiutang(o.id)}
                                      className="p-1 rounded bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white transition"
                                      title="Lunaskan DP/Sisa Tagihan"
                                    >
                                      <CheckCircle className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                  <button 
                                    onClick={() => handleDeleteOrder(o.id)}
                                    className="p-1 rounded bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white transition"
                                    title="Hapus Order"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      {orders.length === 0 && (
                        <tr>
                          <td colSpan="9" className="text-center py-6 text-slate-500">Tidak ada data order ditemukan. Silakan tambahkan order baru.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 3: KAS MASUK & KELUAR ==================== */}
          {activeTab === 'kas' && (
            <div className="space-y-6">
              
              {/* FORM TRANSACTION */}
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
                <h3 className="text-sm font-bold text-white mb-4">Input Arus Kas Manual (Non-Order)</h3>
                
                <form onSubmit={handleAddKas} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Tipe Kas</label>
                    <select 
                      value={newKas.tipe}
                      onChange={(e) => setNewKas({ ...newKas, tipe: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300"
                    >
                      <option value="Masuk">Kas Masuk (Pendapatan)</option>
                      <option value="Keluar">Kas Keluar (Pengeluaran)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Kategori</label>
                    <input 
                      type="text" 
                      required
                      placeholder="cth: Operasional / Omzet"
                      value={newKas.kategori}
                      onChange={(e) => setNewKas({ ...newKas, kategori: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] text-slate-400 mb-1">Keterangan Transaksi</label>
                    <input 
                      type="text" 
                      required
                      placeholder="cth: Pembayaran Sewa Ruko Juni"
                      value={newKas.keterangan}
                      onChange={(e) => setNewKas({ ...newKas, keterangan: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Nominal (IDR)</label>
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        required
                        value={newKas.nominal}
                        onChange={(e) => setNewKas({ ...newKas, nominal: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                      />
                      <button 
                        type="submit" 
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold p-2 rounded-lg text-xs"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* TWO LIST TABLES */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* TABLE KAS MASUK */}
                <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                  <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-center">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Buku Kas Masuk (Penerimaan)</h3>
                      <p className="text-[10px] text-slate-500">Mencatat seluruh arus uang masuk riil</p>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">{formatRupiah(totalKasMasukNominal)}</span>
                  </div>
                  
                  <div className="overflow-x-auto max-h-[400px]">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase text-[9px]">
                        <tr>
                          <th className="py-2.5 px-3">Tanggal</th>
                          <th className="py-2.5 px-3">Keterangan</th>
                          <th className="py-2.5 px-3">Kategori</th>
                          <th className="py-2.5 px-3 text-right">Nominal</th>
                          <th className="py-2.5 px-3 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/60">
                        {kasMasuk
                          .filter(k => k.keterangan.toLowerCase().includes(searchTerm.toLowerCase()) || k.kategori.toLowerCase().includes(searchTerm.toLowerCase()))
                          .map((k, idx) => (
                            <tr key={idx} className="hover:bg-slate-750 transition">
                              <td className="py-2.5 px-3 text-[11px] text-slate-400">{k.tanggal}</td>
                              <td className="py-2.5 px-3 font-semibold text-slate-200">{k.keterangan}</td>
                              <td className="py-2.5 px-3 text-[11px]"><span className="bg-slate-700 px-1.5 py-0.5 rounded text-slate-300">{k.kategori}</span></td>
                              <td className="py-2.5 px-3 text-right text-emerald-400 font-bold">{formatRupiah(k.nominal)}</td>
                              <td className="py-2.5 px-3 text-center">
                                <button 
                                  onClick={() => handleDeleteKasMasuk(idx)}
                                  className="text-rose-400 hover:text-rose-600 p-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* TABLE KAS KELUAR */}
                <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                  <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-center">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">Buku Kas Keluar (Pengeluaran)</h3>
                      <p className="text-[10px] text-slate-500">Mencatat seluruh arus uang keluar riil</p>
                    </div>
                    <span className="text-xs font-extrabold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">{formatRupiah(totalKasKeluarNominal)}</span>
                  </div>
                  
                  <div className="overflow-x-auto max-h-[400px]">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase text-[9px]">
                        <tr>
                          <th className="py-2.5 px-3">Tanggal</th>
                          <th className="py-2.5 px-3">Keterangan</th>
                          <th className="py-2.5 px-3">Kategori</th>
                          <th className="py-2.5 px-3 text-right">Nominal</th>
                          <th className="py-2.5 px-3 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/60">
                        {kasKeluar
                          .filter(k => k.keterangan.toLowerCase().includes(searchTerm.toLowerCase()) || k.kategori.toLowerCase().includes(searchTerm.toLowerCase()))
                          .map((k, idx) => (
                            <tr key={idx} className="hover:bg-slate-750 transition">
                              <td className="py-2.5 px-3 text-[11px] text-slate-400">{k.tanggal}</td>
                              <td className="py-2.5 px-3 font-semibold text-slate-200">{k.keterangan}</td>
                              <td className="py-2.5 px-3 text-[11px]"><span className="bg-slate-700 px-1.5 py-0.5 rounded text-slate-300">{k.kategori}</span></td>
                              <td className="py-2.5 px-3 text-right text-rose-400 font-bold">{formatRupiah(k.nominal)}</td>
                              <td className="py-2.5 px-3 text-center">
                                <button 
                                  onClick={() => handleDeleteKasKeluar(idx)}
                                  className="text-rose-400 hover:text-rose-600 p-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ==================== TAB 4: PIUTANG & HUTANG SUPPLIER ==================== */}
          {activeTab === 'piutang-hutang' && (
            <div className="space-y-6">
              
              {/* INPUT HUTANG SUPPLIER */}
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
                <h3 className="text-sm font-bold text-white mb-4">Pencatatan Hutang Baru ke Supplier</h3>
                <form onSubmit={handleAddHutang} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Nama Supplier</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Nama Supplier Kertas / Bahan"
                      value={newHutangRecord.supplier}
                      onChange={(e) => setNewHutangRecord({ ...newHutangRecord, supplier: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Keterangan / Deskripsi</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Pembelian Nota No..."
                      value={newHutangRecord.keterangan}
                      onChange={(e) => setNewHutangRecord({ ...newHutangRecord, keterangan: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Total Hutang (IDR)</label>
                    <input 
                      type="number" 
                      required
                      value={newHutangRecord.totalHutang}
                      onChange={(e) => setNewHutangRecord({ ...newHutangRecord, totalHutang: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Sudah Dibayar / DP (IDR)</label>
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        value={newHutangRecord.sudahDibayar}
                        onChange={(e) => setNewHutangRecord({ ...newHutangRecord, sudahDibayar: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                      />
                      <button 
                        type="submit" 
                        className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2 rounded-lg text-xs"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* VIEW PIUTANG CUSTOMER */}
                <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                  <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-center">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">Piutang Customer (Belum Lunas)</h3>
                      <p className="text-[10px] text-slate-500">Tagihan pelanggan dari DP atau belum lunas</p>
                    </div>
                    <span className="text-xs font-extrabold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">{formatRupiah(totalPiutang)}</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase text-[9px]">
                        <tr>
                          <th className="py-2.5 px-3">Klien</th>
                          <th className="py-2.5 px-3">No Order</th>
                          <th className="py-2.5 px-3 text-right">Tagihan</th>
                          <th className="py-2.5 px-3 text-right">Sisa Piutang</th>
                          <th className="py-2.5 px-3 text-center">Aksi Pelunasan</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {listPiutang.map((p, idx) => (
                          <tr key={idx} className="hover:bg-slate-750 transition">
                            <td className="py-3 px-3 font-semibold text-white">{p.customer}</td>
                            <td className="py-3 px-3 text-indigo-400">{p.noOrder}</td>
                            <td className="py-3 px-3 text-right text-slate-400">{formatRupiah(p.totalTagihan)}</td>
                            <td className="py-3 px-3 text-right text-rose-400 font-bold">{formatRupiah(p.sisaPiutang)}</td>
                            <td className="py-3 px-3 text-center">
                              <button 
                                onClick={() => handleSettlePiutang(p.noOrder)}
                                className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold transition"
                              >
                                Tandai Lunas
                              </button>
                            </td>
                          </tr>
                        ))}
                        {listPiutang.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center py-6 text-slate-500">Hebat! Tidak ada piutang customer aktif.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* VIEW HUTANG SUPPLIER */}
                <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                  <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-center">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Hutang ke Supplier</h3>
                      <p className="text-[10px] text-slate-500">Daftar hutang bahan baku cetak belum terbayar</p>
                    </div>
                    <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">{formatRupiah(totalHutangSisa)}</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase text-[9px]">
                        <tr>
                          <th className="py-2.5 px-3">Supplier</th>
                          <th className="py-2.5 px-3">Deskripsi</th>
                          <th className="py-2.5 px-3 text-right">Sudah Bayar</th>
                          <th className="py-2.5 px-3 text-right">Sisa Hutang</th>
                          <th className="py-2.5 px-3 text-center">Bayar Parsial</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {hutangs.map((h, idx) => (
                          <tr key={idx} className="hover:bg-slate-750 transition">
                            <td className="py-3 px-3 font-semibold text-white">{h.supplier}</td>
                            <td className="py-3 px-3 text-slate-400">{h.keterangan}</td>
                            <td className="py-3 px-3 text-right text-emerald-400">{formatRupiah(h.sudahDibayar)}</td>
                            <td className="py-3 px-3 text-right text-amber-400 font-bold">{formatRupiah(h.sisaHutang || (h.totalHutang - h.sudahDibayar))}</td>
                            <td className="py-3 px-3 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <input 
                                  type="number" 
                                  placeholder="nominal"
                                  id={`pay-hutang-${idx}`}
                                  className="w-16 bg-slate-900 border border-slate-600 rounded text-[10px] px-1 py-0.5 text-center"
                                />
                                <button 
                                  onClick={() => {
                                    const val = document.getElementById(`pay-hutang-${idx}`).value;
                                    handleSettleHutang(idx, val);
                                    document.getElementById(`pay-hutang-${idx}`).value = '';
                                  }}
                                  className="px-1.5 py-0.5 rounded bg-amber-600 hover:bg-amber-500 text-white text-[10px] font-bold"
                                >
                                  Bayar
                                </button>
                                <button 
                                  onClick={() => handleDeleteHutang(idx)}
                                  className="text-rose-400 hover:text-rose-600 p-0.5 ml-1"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {hutangs.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center py-6 text-slate-500">Bagus! Tidak ada hutang aktif ke supplier.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ==================== TAB 5: CATALOG (HARGA & MARGIN) ==================== */}
          {activeTab === 'catalog' && (
            <div className="space-y-6">
              
              {/* CATALOG ADDITION FORM */}
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
                <h3 className="text-sm font-bold text-white mb-4">Tambah Produk Baru ke Katalog Harga Acuan</h3>
                <form onSubmit={handleAddCatalog} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Nama Produk Cetakan</label>
                    <input 
                      type="text" 
                      required
                      placeholder="cth: Kartu Nama Linen 2 Sisi"
                      value={newCatalogItem.produk}
                      onChange={(e) => setNewCatalogItem({ ...newCatalogItem, produk: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Estimasi HPP Standar / Pcs (IDR)</label>
                    <input 
                      type="number" 
                      required
                      placeholder="Biaya Modal"
                      value={newCatalogItem.hpp}
                      onChange={(e) => setNewCatalogItem({ ...newCatalogItem, hpp: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Harga Jual Standar / Pcs (IDR)</label>
                    <input 
                      type="number" 
                      required
                      placeholder="Harga Jual"
                      value={newCatalogItem.hargaJual}
                      onChange={(e) => setNewCatalogItem({ ...newCatalogItem, hargaJual: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <button 
                      type="submit" 
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg text-xs"
                    >
                      Simpan Produk ke Katalog
                    </button>
                  </div>
                </form>
              </div>

              {/* VIEW CATALOG GRID & LIST */}
              <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white">Acuan Margin Keuntungan Produk Busman Desain</h3>
                  <span className="text-xs text-slate-400">Total: {catalog.length} Produk Acuan</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[9px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Nama Produk</th>
                        <th className="py-3 px-4 text-right">Modal/HPP Standar (Pcs)</th>
                        <th className="py-3 px-4 text-right">Harga Jual Acuan (Pcs)</th>
                        <th className="py-3 px-4 text-right">Laba Kotor Standar</th>
                        <th className="py-3 px-4 text-center">Persentase Margin (%)</th>
                        <th className="py-3 px-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {catalog
                        .filter(c => c.produk.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map((c, idx) => (
                          <tr key={idx} className="hover:bg-slate-750 transition">
                            <td className="py-3 px-4 font-bold text-white">{c.produk}</td>
                            <td className="py-3 px-4 text-right text-rose-400">{formatRupiah(c.hpp)}</td>
                            <td className="py-3 px-4 text-right text-emerald-400 font-semibold">{formatRupiah(c.hargaJual)}</td>
                            <td className="py-3 px-4 text-right text-slate-300 font-medium">{formatRupiah(c.laba)}</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`inline-flex px-2.5 py-1 text-xs leading-5 font-bold rounded-full ${
                                c.margin >= 50 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' : 'bg-amber-500/10 text-amber-400 border border-amber-500/25'
                              }`}>
                                {c.margin}%
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button 
                                onClick={() => handleDeleteCatalog(c.produk)}
                                className="text-rose-400 hover:text-rose-600 p-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 6: LABA RUGI ==================== */}
          {activeTab === 'laba-rugi' && (
            <div className="space-y-6">
              
              {/* LABA RUGI ACCORDING TO UPLOADED EXCEL TEMPLATE */}
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg max-w-2xl mx-auto">
                <div className="text-center border-b border-slate-700 pb-4 mb-6">
                  <h2 className="text-xl font-bold text-white tracking-wide">BUSMAN DESAIN</h2>
                  <p className="text-xs uppercase tracking-widest text-slate-400 mt-1">Laporan Laba Rugi Realisasi Kas</p>
                  <p className="text-[10px] text-slate-500">Per Tanggal: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>

                <div className="space-y-4">
                  
                  {/* PENDAPATAN */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">1. Pendapatan Usaha</h3>
                    <div className="space-y-2 pl-3">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>Penerimaan Kas Masuk (Omzet Tunai/DP)</span>
                        <span className="font-semibold text-emerald-400">{formatRupiah(totalKasMasukNominal)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500 border-b border-slate-700 pb-2">
                        <span>Sisa Piutang Berjalan (Belum Masuk Kas)</span>
                        <span>{formatRupiah(totalPiutang)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-white pt-1">
                        <span>Total Pendapatan Terkumpul</span>
                        <span>{formatRupiah(totalKasMasukNominal)}</span>
                      </div>
                    </div>
                  </div>

                  {/* PENGELUARAN */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">2. Pengeluaran & Beban Usaha</h3>
                    <div className="space-y-2 pl-3">
                      {/* Breakdown Categories dynamically from Kas Keluar */}
                      {Array.from(new Set(kasKeluar.map(k => k.kategori))).map((cat, i) => {
                        const totalCat = kasKeluar.filter(k => k.kategori === cat).reduce((a, c) => a + c.nominal, 0);
                        return (
                          <div key={i} className="flex justify-between text-xs text-slate-300">
                            <span>{cat}</span>
                            <span className="text-rose-400">({formatRupiah(totalCat)})</span>
                          </div>
                        );
                      })}
                      {kasKeluar.length === 0 && (
                        <p className="text-xs text-slate-500">Belum ada pengeluaran kas tercatat.</p>
                      )}
                      
                      <div className="flex justify-between text-sm font-bold text-white border-t border-slate-700 pt-2">
                        <span>Total Pengeluaran Kas (Beban)</span>
                        <span className="text-rose-400">({formatRupiah(totalKasKeluarNominal)})</span>
                      </div>
                    </div>
                  </div>

                  {/* SUMMARY LABA BERSIH */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-700/60 mt-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Laba Bersih Aktual</h4>
                        <p className="text-[10px] text-slate-500">Pendapatan Riil - Pengeluaran Riil</p>
                      </div>
                      <span className={`text-xl font-black ${labaBersihReal >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {formatRupiah(labaBersihReal)}
                      </span>
                    </div>
                  </div>

                </div>

                {/* NOTE CARD AT THE FOOTER OF PROFIT LOSS */}
                <div className="mt-6 p-3 bg-indigo-950/40 rounded-lg border border-indigo-500/20 text-[11px] text-indigo-300 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0 text-indigo-400 mt-0.5" />
                  <div>
                    Aplikasi ini menghitung <strong>Laba Rugi secara real-time</strong>. Setiap kali Anda mencatat Kas Masuk (DP/Pelunasan Order) dan Kas Keluar (Beli Bahan/Vendor/Operasional), laporan di atas otomatis terupdate tanpa perlu reload halaman.
                  </div>
                </div>

              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}