import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Noticia {
  titulo: string;
  autor: string;
  data: Date;
  conteudo: string;
  curtidas: number;
  comentarios: string[];
  novoComentario?: string;
}

@Component({
  selector: 'app-site',
  imports: [FormsModule],
  templateUrl: './site.html',
  styleUrl: './site.css'
})
export class Site {
  noticias: Noticia[] = [
    {
      titulo: "Inovação em Tecnologia: Novo Chip Promete Revolucionar os Smartphones",
      autor: "Maria Silva",
      data: new Date('2025-09-19'),
      conteudo: "A empresa GlobalTech anunciou o lançamento de um chip ultra-rápido para smartphones, que promete reduzir pela metade o tempo de processamento de aplicativos e jogos. Segundo os desenvolvedores, a inovação utiliza uma tecnologia de 3nm, garantindo maior eficiência energética e velocidade. O chip será lançado em modelos da próxima geração de smartphones da empresa. Especialistas acreditam que a mudança pode redefinir o mercado nos próximos anos.",
      curtidas: 0,
      comentarios: ['Muito útil para projetos grandes.'],
      novoComentario: ''
    },

    {
      titulo: "Mudanças Climáticas: ONU Lança Plano de Ação Global",
      autor: "João Pereira",
      data: new Date('2025-09-18'),
      conteudo: "A ONU revelou um plano de ação global com metas rigorosas para reduzir as emissões de gases de efeito estufa até 2030. O novo acordo envolve 190 países e foca na transição para energias renováveis, além de esforços conjuntos para reflorestamento em áreas devastadas. A comunidade internacional reage com expectativas altas, porém preocupações com a implementação eficaz ainda permanecem.",
      curtidas: 0,
      comentarios: [],
      novoComentario: ''
    },

    {
      titulo: "Moda Sustentável: Marca Brasileira Lança Linha de Roupas Feitas com Materiais Recicláveis",
      autor: "Carla Souza",
      data: new Date('2025-09-17'),
      conteudo: "A marca brasileira EcoVibe anunciou o lançamento de uma linha de roupas desenvolvidas a partir de materiais recicláveis, incluindo plásticos retirados dos oceanos. A coleção foi criada com o objetivo de promover a sustentabilidade e conscientizar os consumidores sobre o impacto ambiental da indústria da moda. A iniciativa tem recebido elogios tanto no Brasil quanto internacionalmente, marcando um passo importante para um futuro mais verde.",
      curtidas: 0,
      comentarios: ['Ótima notícia!', 'Mal posso esperar para usar.'],
      novoComentario: ''
    }
  ];

  adicionarComentario(noticia: Noticia) {
    const texto = noticia.novoComentario?.trim();
    if (texto) {
      noticia.comentarios.push(texto);
      noticia.novoComentario = '';
    }
  }
  incrementar(noticia: Noticia) {
    noticia.curtidas++;
  }
  decrementar(noticia: Noticia) {
    if (noticia.curtidas > 0) {
      noticia.curtidas--;
    }
  }
}