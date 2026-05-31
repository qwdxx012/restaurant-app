import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "~/hooks/useCart";
import Modal from "~/components/ui/Modal";
import Button from "~/components/ui/Button";

// Метаданные страницы оформления заказа
export function meta() {
  return [{ title: "Оформление заказа | НАТК" }];
}

// Страница оформления и имитации оплаты заказа
export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  // Состояния полей формы
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  // Способ оплаты: карта или наличные
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");

  // Состояние модального окна подтверждения
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Состояние обработки платежа (имитация загрузки)
  const [isProcessing, setIsProcessing] = useState(false);

  // Если корзина пуста — нечего оформлять
  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-stone-700 mb-4">
          Нечего оформлять
        </h2>
        <Link
          to="/menu"
          className="text-tom-thumb-600 hover:underline text-lg"
        >
          Перейти в меню
        </Link>
      </div>
    );
  }

  // Обработчик отправки формы
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    // Отменяем стандартную перезагрузку страницы браузером
    e.preventDefault();

    // Валидация обязательных полей
    if (!name.trim() || !phone.trim()) {
      alert("Заполните имя и телефон");
      return;
    }

    // Включаем состояние обработки
    setIsProcessing(true);

    // Имитируем задержку обработки платежа (2 секунды)
    setTimeout(() => {
      setIsProcessing(false);
      setIsModalOpen(true);
    }, 2000);
  };

  // Закрытие модального окна: очищаем корзину и возвращаемся на главную
  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-tom-thumb-900 mb-8 text-center">
        Оформление заказа
      </h1>

      {/* Форма оформления заказа */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Поле: имя */}
        <div>
          <label className="block text-stone-700 font-medium mb-2">
            Ваше имя *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tom-thumb-400"
            placeholder="Иван Иванов"
          />
        </div>

        {/* Поле: телефон */}
        <div>
          <label className="block text-stone-700 font-medium mb-2">
            Телефон *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tom-thumb-400"
            placeholder="+7 (999) 123-45-67"
          />
        </div>

        {/* Поле: комментарий к заказу */}
        <div>
          <label className="block text-stone-700 font-medium mb-2">
            Комментарий к заказу
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tom-thumb-400"
            rows={3}
            placeholder="Пожелания, аллергии..."
          />
        </div>

        {/* Выбор способа оплаты */}
        <div>
          <label className="block text-stone-700 font-medium mb-2">
            Способ оплаты
          </label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="card"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
                className="accent-tom-thumb-600"
              />
              Картой онлайн
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={() => setPaymentMethod("cash")}
                className="accent-tom-thumb-600"
              />
              Наличными
            </label>
          </div>
        </div>

        {/* Итоговый состав заказа */}
        <div className="bg-stone-100 rounded-2xl p-5">
          <h3 className="font-bold text-stone-800 mb-3">Ваш заказ:</h3>
          {items.map((item) => (
            <div
              key={item.menuItem.id}
              className="flex justify-between text-sm text-stone-600 py-1"
            >
              <span>
                {item.menuItem.name} × {item.quantity}
              </span>
              <span>{item.menuItem.price * item.quantity} ₽</span>
            </div>
          ))}
          {/* Итоговая сумма */}
          <div className="border-t border-stone-300 mt-3 pt-3 flex justify-between font-bold text-lg">
            <span>Итого:</span>
            <span className="text-tom-thumb-700">{totalAmount} ₽</span>
          </div>
        </div>

        {/* Кнопка отправки формы */}
        <Button
          type="submit"
          disabled={isProcessing}
          className="w-full py-4 text-lg"
        >
          {isProcessing ? "Обработка платежа..." : "Оплатить заказ"}
        </Button>
      </form>

      {/* Модальное окно подтверждения заказа */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Заказ оформлен!"
      >
        <div className="text-center py-4">
          <p className="text-lg text-stone-700 mb-2">
            Спасибо, {name}!
          </p>
          <p className="text-stone-500 mb-6">
            Ваш заказ на сумму {totalAmount} ₽ принят. Мы свяжемся с вами по
            телефону {phone}.
          </p>
          <Button onClick={handleCloseModal} className="w-full">
            На главную
          </Button>
        </div>
      </Modal>
    </div>
  );
}
