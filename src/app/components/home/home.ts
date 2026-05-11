import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  featuredRewards = [
    {
      id: 1,
      title: 'Reloj de Lujo Edition',
      points: '5,000 pts',
      image: 'hero_rewards_banner_1778086919696.png' // Use generated image
    },
    {
      id: 2,
      title: 'Audífonos Pro Wireless',
      points: '3,500 pts',
      image: 'reward_tech_gadget_1778086965298.png'
    },
    {
      id: 3,
      title: 'Tarjeta de Regalo VIP',
      points: '1,200 pts',
      image: 'reward_luxury_watch_1778086943340.png'
    }
  ];

  faqs = [
    {
      question: '¿Tiene algún costo unirse al programa de puntos?',
      answer: '¡No, es totalmente gratis! Solo necesitas tener una cuenta activa en nuestra plataforma. Automáticamente comenzarás a acumular puntos desde tu primera compra.',
      open: false
    },
    {
      question: '¿Cómo acumulo puntos?',
      answer: 'Es muy sencillo. Por cada compra que realices, un porcentaje del valor total se convertirá en puntos que se sumarán a tu perfil. ¡Entre más compre, más rápido sumas!',
      open: false
    },
    {
      question: '¿Cómo funciona el marcador de porcentaje en los premios?',
      answer: 'Queremos que sepas exactamente qué tan cerca estás de tu recompensa. Cada producto en nuestro catálogo de premios tiene un valor en puntos. La barra de progreso calcula automáticamente cuántos puntos tienes actualmente frente a lo que cuesta el premio, mostrándote tu avance del 0% al 100%.',
      open: false
    },
    {
      question: '¿Mis puntos acumulados tienen fecha de caducidad?',
      answer: 'Tus puntos tienen una vigencia de 12 meses desde el momento en que los adquieres. Te enviaremos una notificación antes de que expiren para que no pierdas la oportunidad de canjearlos.',
      open: false
    },
    {
      question: '¿Puedo transferir mis puntos a otra cuenta o canjearlos por dinero en efectivo?',
      answer: 'Los puntos son personales, intransferibles y exclusivos para canjear por los productos de nuestro catálogo de recompensas. No pueden ser canjeados por dinero en efectivo.',
      open: false
    },
    {
      question: '¿Debo pagar el envío del producto que canjeé?',
      answer: '¡El envío va por nuestra cuenta! Una vez alcances el 100% y reclames tu premio, te lo enviaremos sin costo adicional.',
      open: false
    }
  ];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
