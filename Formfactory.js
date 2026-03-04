
class FormFactory {
  getTheme()     { throw new Error('método abstracto'); }
  getBadge()     { throw new Error('método abstracto'); }
  getTitle()     { throw new Error('método abstracto'); }
  getFields()    { throw new Error('método abstracto'); }
  getFactoryId() { throw new Error('método abstracto'); }
}


class DatosBasicosFactory extends FormFactory {
  getTheme()     { return 'theme-1'; }
  getBadge()     { return 'Formulario 1 de 3 — Datos Básicos'; }
  getTitle()     { return 'Datos Básicos'; }
  getFactoryId() { return 'DatosBasicosFactory'; }
  getFields() {
    return `
      <div class="field">
        <label>Nombre(s)</label>
        <input type="text" placeholder="Ej. Juan Carlos" />
      </div>
      <div class="field">
        <label>Apellidos</label>
        <input type="text" placeholder="Ej. García López" />
      </div>
      <div class="field">
        <label>Correo Electrónico</label>
        <input type="email" placeholder="Ej. juan@correo.com" />
      </div>`;
  }
}


class DireccionFactory extends FormFactory {
  getTheme()     { return 'theme-2'; }
  getBadge()     { return 'Formulario 2 de 3 — Dirección'; }
  getTitle()     { return 'Dirección'; }
  getFactoryId() { return 'DireccionFactory'; }
  getFields() {
    return `
      <div class="field">
        <label>Calle y Número</label>
        <input type="text" placeholder="Ej. Av. Insurgentes 100" />
      </div>
      <div class="field">
        <label>Ciudad</label>
        <input type="text" placeholder="Ej. Ciudad de México" />
      </div>
      <div class="field">
        <label>Estado</label>
        <select>
          <option value="">Selecciona un estado...</option>
          <option>Baja California</option>
          <option>CDMX</option>
          <option>Jalisco</option>
          <option>Nuevo León</option>
          <option>Sonora</option>
        </select>
      </div>`;
  }
}


class DetallesFactory extends FormFactory {
  getTheme()     { return 'theme-3'; }
  getBadge()     { return 'Formulario 3 de 3 — Detalles'; }
  getTitle()     { return 'Detalles Adicionales'; }
  getFactoryId() { return 'DetallesFactory'; }
  getFields() {
    return `
      <div class="field">
        <label>Teléfono</label>
        <input type="tel" placeholder="Ej. +52 55 1234 5678" />
      </div>
      <div class="field">
        <label>Ocupación</label>
        <select>
          <option value="">Selecciona...</option>
          <option>Estudiante</option>
          <option>Desarrollador</option>
          <option>Diseñador</option>
          <option>Otro</option>
        </select>
      </div>
      <div class="field">
        <label>Comentarios</label>
        <textarea placeholder="Notas adicionales..."></textarea>
      </div>`;
  }
}


class FormBuilder {
  constructor(factories) {
    this.factories = factories;
    this.step = 0;
  }

  build() {
    const f = this.factories[this.step];


    document.body.className = f.getTheme();


    document.getElementById('badge').textContent      = f.getBadge();
    document.getElementById('form-title').textContent = f.getTitle();
    document.getElementById('fields').innerHTML       = f.getFields();


    this.factories.forEach((_, i) => {
      const d = document.getElementById(`dot-${i}`);
      d.className = 'step-dot';
      if (i < this.step)        d.classList.add('done');
      else if (i === this.step) d.classList.add('current');
    });

  
    const last = this.step === this.factories.length - 1;
    document.getElementById('btn-prev').disabled      = this.step === 0;
    document.getElementById('btn-next').style.display = last ? 'none' : '';
    document.getElementById('btn-save').style.display = last ? ''     : 'none';


    document.getElementById('pattern-box').innerHTML =
      `AbstractFactory → <span class="hi">${f.getFactoryId()}</span><br>` +
      `getTheme()  → <span class="hi">${f.getTheme()}</span><br>` +
      `getTitle()  → <span class="hi">${f.getTitle()}</span><br>` +
      `getFields() → <span class="hi">HTML del paso ${this.step + 1}</span>`;

    document.getElementById('factory-label').textContent =
      `fábrica activa: ${f.getFactoryId()}`;

 
    const card = document.getElementById('card');
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = '';
  }

  next() { if (this.step < this.factories.length - 1) { this.step++; this.build(); } }
  prev() { if (this.step > 0)                          { this.step--; this.build(); } }
}