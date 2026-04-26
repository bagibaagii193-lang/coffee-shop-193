"use client";

import { useState } from "react";

type Coffee = {
  id: number;
  name: string;
  shortDesc: string;
  fullDesc: string;
  price: number;
  emoji: string;
  type: string;
};

const coffees: Coffee[] = [
  {
    id: 1,
    name: "Americano",
    shortDesc: "Зөөлөн, classic black coffee.",
    fullDesc:
      "Americano нь espresso дээр халуун ус нэмсэн цэвэр, зөөлөн амттай coffee юм. Өдөр тутмын уухад тохиромжтой, сэргээштэй classic сонголт.",
    price: 9000,
    emoji: "☕",
    type: "Black Coffee",
  },
  {
    id: 2,
    name: "Cappuccino",
    shortDesc: "Сүүтэй, хөөсөрсөн зөөлөн coffee.",
    fullDesc:
      "Cappuccino нь espresso, steamed milk, milk foam хосолсон тэнцвэртэй амттай coffee юм. Зөөлөн бүтэцтэй, creamy амт мэдрүүлнэ.",
    price: 12000,
    emoji: "🥛",
    type: "Milk Coffee",
  },
  {
    id: 3,
    name: "Caramel Macchiato",
    shortDesc: "Карамельтай, илүү баялаг амттай coffee.",
    fullDesc:
      "Caramel Macchiato нь espresso, milk болон caramel syrup орсон илүү баялаг, зөөлөн бөгөөд амтлаг coffee юм. Амттай сонголт хайж байвал тохиромжтой.",
    price: 14000,
    emoji: "🍯",
    type: "Special Coffee",
  },
];

export default function Home() {
  const [selectedCoffee, setSelectedCoffee] = useState<Coffee>(coffees[0]);
  const [quantity, setQuantity] = useState(1);
  const [showCheckout, setShowCheckout] = useState(false);

  const deliveryFee = 3000;
  const subtotal = selectedCoffee.price * quantity;
  const total = subtotal + deliveryFee;

  const handleSelectCoffee = (coffee: Coffee) => {
    setSelectedCoffee(coffee);
    setQuantity(1);
    setShowCheckout(false);
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
    setShowCheckout(false);
  };

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    setShowCheckout(false);
  };

  const handleCheckout = () => {
    setShowCheckout(true);

    setTimeout(() => {
      document.getElementById("checkout-section")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  };

  const handlePayment = () => {
    alert("Төлбөр амжилттай төлөгдлөө!");
    setQuantity(1);
    setShowCheckout(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#140d09] text-white">
      <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-14">
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-300">
              Coffee Shop
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
              3 төрлийн coffee-оос сонгоод захиалаарай
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              Coffee дээр дарахад дэлгэрэнгүй тайлбар болон захиалгын хэсэг
              баруун талд шууд солигдож харагдана.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[420px_1fr]">
            {/* LEFT - Coffee list */}
            <div className="space-y-5">
              {coffees.map((coffee) => {
                const active = selectedCoffee.id === coffee.id;

                return (
                  <button
                    key={coffee.id}
                    type="button"
                    onClick={() => handleSelectCoffee(coffee)}
                    className={`w-full rounded-[2rem] border p-5 text-left shadow-xl transition-all duration-300 ${
                      active
                        ? "border-yellow-300 bg-white text-[#2b1d14] scale-[1.02]"
                        : "border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-20 w-20 items-center justify-center rounded-2xl text-4xl ${
                          active ? "bg-[#f4e5d4]" : "bg-white/10"
                        }`}
                      >
                        {coffee.emoji}
                      </div>

                      <div className="flex-1">
                        <p
                          className={`text-xs font-bold uppercase tracking-[0.25em] ${
                            active ? "text-[#8b5e34]" : "text-yellow-300"
                          }`}
                        >
                          {coffee.type}
                        </p>
                        <h3 className="mt-1 text-2xl font-black">
                          {coffee.name}
                        </h3>
                        <p
                          className={`mt-2 text-sm ${
                            active ? "text-[#6b5546]" : "text-white/75"
                          }`}
                        >
                          {coffee.shortDesc}
                        </p>
                        <p className="mt-3 text-lg font-black">
                          {coffee.price.toLocaleString()}₮
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT - Detail + Order */}
            <div className="rounded-[2.5rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div
                key={selectedCoffee.id}
                style={{ animation: "slideFade 0.35s ease" }}
                className="grid gap-8 lg:grid-cols-[1fr_380px]"
              >
                {/* Detail */}
                <div className="rounded-[2rem] bg-white p-6 text-[#2b1d14] md:p-8">
                  <div className="flex h-64 items-center justify-center rounded-[1.8rem] bg-[#f4e5d4] text-8xl shadow-inner">
                    {selectedCoffee.emoji}
                  </div>

                  <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-[#8b5e34]">
                    {selectedCoffee.type}
                  </p>

                  <h2 className="mt-2 text-4xl font-black">
                    {selectedCoffee.name}
                  </h2>

                  <p className="mt-4 text-lg leading-8 text-[#6b5546]">
                    {selectedCoffee.fullDesc}
                  </p>

                  <div className="mt-8 rounded-2xl bg-[#f8f1e8] p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#6b5546]">
                        Нэгж үнэ
                      </span>
                      <span className="text-3xl font-black">
                        {selectedCoffee.price.toLocaleString()}₮
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order section */}
                <div className="rounded-[2rem] bg-[#2b1d14] p-6 text-white">
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
                    Захиалга
                  </p>

                  <h3 className="mt-3 text-3xl font-black">
                    {selectedCoffee.name}
                  </h3>

                  <div className="mt-6 rounded-2xl bg-white/10 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Тоо ширхэг</span>

                      <div className="flex items-center gap-3 rounded-full bg-white p-2 text-[#2b1d14] shadow">
                        <button
                          type="button"
                          onClick={handleDecrease}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2b1d14] text-xl font-black text-white transition hover:bg-[#6f4e37]"
                        >
                          -
                        </button>

                        <span className="w-10 text-center text-xl font-black">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          onClick={handleIncrease}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2b1d14] text-xl font-black text-white transition hover:bg-[#6f4e37]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-white/70">Барааны дүн</span>
                      <span className="text-2xl font-black">
                        {subtotal.toLocaleString()}₮
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-white/70">Хүргэлт</span>
                      <span className="font-bold">
                        {deliveryFee.toLocaleString()}₮
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-lg font-black">Нийт төлөх</span>
                      <span className="text-3xl font-black text-yellow-300">
                        {total.toLocaleString()}₮
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="mt-6 w-full rounded-full bg-yellow-300 py-4 font-black text-[#2b1d14] transition hover:bg-yellow-200"
                  >
                    Тооцоо хийх
                  </button>

                  {showCheckout && (
                    <div
                      id="checkout-section"
                      className="mt-6 rounded-[1.8rem] bg-white p-5 text-[#2b1d14]"
                    >
                      <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#8b5e34]">
                        QPay
                      </p>

                      <h4 className="mt-2 text-2xl font-black">
                        Төлбөрийн хэсэг
                      </h4>

                      <div className="mx-auto mt-5 flex h-48 w-48 items-center justify-center rounded-3xl bg-[#f4e5d4] text-4xl font-black">
                        QR
                      </div>

                      <div className="mt-5 space-y-2 rounded-2xl bg-[#f8f1e8] p-4">
                        <div className="flex justify-between">
                          <span>Бүтээгдэхүүн</span>
                          <strong>{selectedCoffee.name}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Тоо ширхэг</span>
                          <strong>{quantity}</strong>
                        </div>
                        <div className="flex justify-between border-t border-black/10 pt-3">
                          <span>Нийт төлөх</span>
                          <strong>{total.toLocaleString()}₮</strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handlePayment}
                        className="mt-5 w-full rounded-full bg-[#2b1d14] py-4 font-black text-white transition hover:bg-[#6f4e37]"
                      >
                        Төлбөр төлөгдсөн
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes slideFade {
          from {
            opacity: 0;
            transform: translateX(24px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </main>
  );
}