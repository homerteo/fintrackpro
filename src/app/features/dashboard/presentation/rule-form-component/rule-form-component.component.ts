import { Component, computed, inject, effect } from '@angular/core';
import { NonNullableFormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { RuleEvaluatorService } from '../../domain/services/rule-evaluator.service';
import { RuleDomainService } from '../../domain/services/rule-domain-service.service';
import { RULE_STRATEGIES } from '../../domain/tokens/rule-strategy.token';

@Component({
  selector: 'app-rule-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './rule-form-component.component.html',
  styleUrl: './rule-form-component.component.scss'
})
export class RuleFormComponentComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly ruleEvaluatorService = inject(RuleEvaluatorService);
  private readonly ruleDomainService = inject(RuleDomainService);
  protected readonly strategies = inject(RULE_STRATEGIES);
  protected readonly campos = [
    { value: 'monto', label: 'Monto' },
  ];

  public readonly ruleForm: FormGroup = this.fb.group({
    campo: ['monto', Validators.required],
    operador: ['GREATER_THAN', Validators.required],
    valorSimple: [0],
    valorRango: this.fb.group({
      min: [0],
      max: [0]
    })
  });

  public readonly mode = toSignal(this.ruleForm.get('operador')!.valueChanges, { initialValue: this.ruleForm.get('operador')?.value });

  protected readonly tipoInput = computed(() =>
    this.ruleEvaluatorService.getStrategy(this.mode()).uiConfig.tipoInput
  );

  constructor() {
    effect(() => {
      const tipo = this.tipoInput();
    if (tipo === 'range') {
      this.ruleForm.get('valorSimple')?.disable();
      this.ruleForm.get('valorRango')?.enable();
      this.ruleForm.get('valorSimple')?.setValue(0);
    } else {
      this.ruleForm.get('valorSimple')?.enable();
      this.ruleForm.get('valorRango')?.disable();
      this.ruleForm.get('valorRango')?.setValue({ min: 0, max: 0 });
    }
    });
  }

  public onSubmit(): void {
    if (this.ruleForm.invalid) return;

    const { campo, operador, valorSimple, valorRango } = this.ruleForm.value;
    const tipo = this.tipoInput();

    // Extraemos solo el valor que aplica según la estrategia activa
    const valorFinal = tipo === 'range' ? [valorRango?.min, valorRango?.max] : valorSimple;

    this.ruleDomainService.agregarRegla({
      id: crypto.randomUUID(),
      campo: campo!,
      operador: operador!,
      valor: valorFinal
    });
  }
}
