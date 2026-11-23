'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Search, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Phone, 
  MapPin, 
  MessageSquare,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { getOrders, getOrderByTracking } from '@/lib/store-data';
import { Order } from '@/types';
import { formatDZD } from '@/lib/utils';
import Link from 'next/link';

function SuiviContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('code') || '';

  const [queryCode, setQueryCode] = useState(initialCode);
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialCode) {
      searchOrder(initialCode);
    }
  }, [initialCode]);

  const searchOrder = async (code: string) => {
    if (!code.trim()) return;
    setLoading(true);
    setSearched(true);
    const found = await getOrderByTracking(code);
    setOrder(found);
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchOrder(queryCode);
  };

  // Status mapping
  const statuses = [
    { key: 'nouveau', label: 'Commande Enregistrée', desc: 'Votre commande a été reçue par notre équipe.' },
    { key: 'confirme_tel', label: 'Confirmée par Téléphone', desc: 'Coordonnées et adresse validées.' },
    { key: 'en_preparation', label: 'En Préparation', desc: 'Flacon original inspecté et emballé sous protection.' },
    { key: 'expedie', label: 'Expédiée', desc: 'Colis confié au transporteur express (Yalidine / ZR).' },
    { key: 'livre', label: 'Livrée', desc: 'Colis remis en main propre et paiement effectué.' },
  ];

  const getStepIndex = (status: Order['status']) => {
    switch (status) {
      case 'nouveau': return 0;
      case 'confirme_tel': return 1;
      case 'en_preparation': return 2;
      case 'expedie': return 3;
      case 'livre': return 4;
      case 'annule':
      case 'retour': return -1;
      default: return 0;
    }
  };

  const currentStep = order ? getStepIndex(order.status) : 0;

  return (
    <div className="bg-[#080808] min-h-screen text-[#F8F8F8] py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* HEADER */}
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/30 text-xs text-[#D4AF37]">
          <Truck className="w-3.5 h-3.5" />
          <span>Suivi des Expéditions 58 Wilayas</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Suivre l&apos;Acheminement de Votre Colis
        </h1>
        <p className="text-xs text-[#9A9A9A]">
          Saisissez votre code de suivi (ex: <strong className="text-white">RED-8419</strong>) pour vérifier en temps réel où se trouve votre parfum.
        </p>
      </div>

      {/* SEARCH FORM */}
      <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-12">
        <div className="flex gap-2 p-1.5 bg-[#141414] border border-[#D4AF37]/40 rounded-2xl shadow-xl">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Code de suivi (ex: RED-8419)..."
              value={queryCode}
              onChange={(e) => setQueryCode(e.target.value)}
              className="w-full bg-transparent pl-11 pr-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none uppercase font-mono tracking-wider"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="gold-button px-6 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-1.5"
          >
            <span>Vérifier</span>
          </button>
        </div>
      </form>

      {/* RESULT SECTION */}
      {loading ? (
        <div className="text-center py-12 text-[#D4AF37]">
          <Clock className="w-8 h-8 animate-spin mx-auto mb-2" />
          <span className="text-xs uppercase tracking-widest">Recherche de votre colis...</span>
        </div>
      ) : order ? (
        <div className="bg-[#111111] border border-[#D4AF37]/35 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8">
          {/* TRACKING HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Dossier de Livraison
              </span>
              <h2 className="font-mono text-2xl font-bold text-white mt-0.5">
                {order.tracking_code}
              </h2>
              <span className="text-xs text-[#9A9A9A]">
                Destinataire : <strong className="text-white">{order.customer_name}</strong> &middot; {order.customer_phone}
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-[#9A9A9A] uppercase tracking-wider block">
                Destination
              </span>
              <span className="font-serif text-lg font-bold text-[#F3E5AB]">
                {order.commune}, Wilaya {order.wilaya_code} ({order.wilaya_name})
              </span>
              <span className="text-xs text-[#9A9A9A] block mt-0.5 capitalize">
                Mode : {order.delivery_type === 'domicile' ? 'À Domicile' : 'Point Relais / Stop-Desk'}
              </span>
            </div>
          </div>

          {/* STATUS STEPPER PROGRESS BAR */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block">
              État d&apos;avancement de l&apos;expédition
            </span>

            {order.status === 'annule' ? (
              <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-xl text-red-200 text-xs">
                Cette commande a été annulée.
              </div>
            ) : order.status === 'retour' ? (
              <div className="p-4 bg-orange-950/40 border border-orange-500/30 rounded-xl text-orange-200 text-xs">
                Ce colis a fait l&apos;objet d&apos;un retour à l&apos;expéditeur.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {statuses.map((step, idx) => {
                  const isDone = currentStep >= idx;
                  const isCurrent = currentStep === idx;
                  return (
                    <div
                      key={step.key}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isCurrent
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-lg'
                          : isDone
                          ? 'bg-[#181818] border-[#D4AF37]/40 text-white/90'
                          : 'bg-[#141414] border-white/5 text-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isDone ? 'text-[#D4AF37]' : 'text-white/20'
                          }`}
                        />
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          Étape 0{idx + 1}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold leading-tight">{step.label}</h4>
                      <p className="text-[10px] text-white/50 mt-1 leading-snug">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ITEMS IN PACKAGE */}
          <div className="p-4 bg-[#141414] rounded-xl border border-white/5 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#9A9A9A] font-semibold block">
              Contenu du Colis ({order.items.length} article{order.items.length > 1 ? 's' : ''})
            </span>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover bg-black border border-white/10"
                    />
                    <div>
                      <span className="text-white font-medium block">
                        {item.brand} - {item.name}
                      </span>
                      <span className="text-[10px] text-[#9A9A9A]">
                        {item.quantity}x {item.volume_ml}ml &middot; {item.type}
                      </span>
                    </div>
                  </div>
                  <span className="text-[#F3E5AB] font-semibold">
                    {formatDZD(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* TOTAL COD */}
            <div className="pt-3 border-t border-white/10 flex justify-between items-center text-sm font-bold">
              <span className="text-white">Montant à régler au livreur (Cash)</span>
              <span className="text-[#D4AF37] font-serif text-lg">
                {formatDZD(order.total_amount)}
              </span>
            </div>
          </div>

          {/* CONTACT WHATSAPP */}
          <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <a
              href={`https://wa.me/213555123456?text=${encodeURIComponent(
                `Bonjour Redouane, je vous contacte concernant le suivi de ma commande ${order.tracking_code}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20BD5A] text-black font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Assistance Directe WhatsApp</span>
            </a>

            <Link
              href="/catalogue"
              className="text-xs text-[#9A9A9A] hover:text-white transition-colors"
            >
              Découvrir d&apos;autres parfums &rarr;
            </Link>
          </div>
        </div>
      ) : searched ? (
        <div className="text-center py-12 bg-[#111111] rounded-2xl border border-white/10 space-y-4 max-w-lg mx-auto">
          <AlertCircle className="w-10 h-10 text-orange-400 mx-auto" />
          <h3 className="font-serif text-lg font-bold text-white">
            Aucun colis trouvé avec la référence &quot;{queryCode}&quot;
          </h3>
          <p className="text-xs text-[#9A9A9A] max-w-xs mx-auto">
            Vérifiez l&apos;orthographe de votre numéro (ex: RED-8419) ou contactez notre assistance WhatsApp avec votre nom et numéro de téléphone.
          </p>
          <a
            href="https://wa.me/213555123456"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gold-button py-2.5 px-6 rounded-xl text-xs uppercase tracking-widest font-semibold"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contacter le support client</span>
          </a>
        </div>
      ) : null}
    </div>
  );
}

export default function SuiviPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808] p-10 text-center text-[#D4AF37]">Chargement du suivi de colis...</div>}>
      <SuiviContent />
    </Suspense>
  );
}

