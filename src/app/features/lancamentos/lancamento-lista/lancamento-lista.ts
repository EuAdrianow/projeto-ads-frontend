import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { LancamentoRequest, LancamentoResponse } from '../../../models/lancamento.model';
import { LancamentoService } from '../../../core/services/lancamento.service';
import { LancamentoForm } from '../lancamento-form/lancamento-form';

@Component({
  imports: [CurrencyPipe, DatePipe, LancamentoForm],
  selector: 'app-lancamento-lista',
  styleUrl: './lancamento-lista.css',
  templateUrl: './lancamento-lista.html',
})

export class LancamentoLista implements OnInit {
  lancamentos = signal<LancamentoResponse[]>([]);
  carregando = signal(false);
  erro = signal('');
  lancamentoSelecionado: LancamentoRequest | null = null;
  idLancamentoSelecionado = signal<number | null>(null);
 
  constructor(private lancamentoService: LancamentoService) {}
  ngOnInit(): void { this.carregar(); }
 
  carregar(): void {
    this.carregando.set(true);
    this.erro.set('');
    this.lancamentoService.listar().subscribe({
      next: dados => {
        this.lancamentos.set(dados);
        this.carregando.set(false);
      },
      error: err => {
        this.erro.set('Não foi possível carregar os lançamentos.');
        this.carregando.set(false);
        console.error(err);
      }
    });
  }
editar(lancamento: LancamentoResponse): void {
  this.idLancamentoSelecionado.set(lancamento.id);

  this.lancamentoSelecionado = {
    descricao: lancamento.descricao,
    valor: lancamento.valor,
    dataLancamento: lancamento.dataLancamento,
    observacao: lancamento.observacao,
    categoriaId: lancamento.categoriaId
  };
}
}