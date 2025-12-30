import { Component } from '@angular/core';

interface IntegrationRecord {
  Fecha: string;
  TipoIntegracion: string;
  Accion: string;
  NumeroPrecarga: number | null;
  IdIntegracion: number | null;
  Estado: number;
  Input: string | null;
  Output: string | null;
  Id: number;
}

interface IntegrationViewModel extends IntegrationRecord {
  formattedInput: string;
  formattedOutput: string;
}

const RAW_DATA: IntegrationRecord[] = [
  {
    Fecha: '2025-12-26T19:45:37.057',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'ALTA_SOLICITUD',
    NumeroPrecarga: 11815,
    IdIntegracion: 1,
    Estado: 200,
    Input:
      '{"IdIntegracion":1,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":296,"Cliente":"DEV - MAGUI LEO TECNONETT","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"202512250","ImporteComprobante":270000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"0140000701100008710068","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"PROVINCIA","Detalle":"Observaciones: PAYMENTS GROUP S.A. / KONDRATIUK"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"IdSolicitud":11815}}',
    Id: 1
  },
  {
    Fecha: '2025-12-26T19:46:18.517',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'ALTA_SOLICITUD',
    NumeroPrecarga: null,
    IdIntegracion: 1,
    Estado: 400,
    Input:
      '{"IdIntegracion":1,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":11296,"Cliente":"DEV - MAGUI LEO TECNONETT","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"202512250","ImporteComprobante":270000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"0140000701100008710068","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"PROVINCIA","Detalle":"Observaciones: PAYMENTS GROUP S.A. / KONDRATIUK"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de negocio","errors":{"datos.IdCliente":["El cliente 11296 - DEV - MAGUI LEO TECNONETT no existe."]}},"Data":{"IdIntegracion":1,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":11296,"Cliente":"DEV - MAGUI LEO TECNONETT","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"202512250","ImporteComprobante":270000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"0140000701100008710068","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"PROVINCIA","Detalle":"Observaciones: PAYMENTS GROUP S.A. / KONDRATIUK"}}',
    Id: 2
  },
  {
    Fecha: '2025-12-26T19:47:13.65',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'ALTA_SOLICITUD',
    NumeroPrecarga: null,
    IdIntegracion: 1,
    Estado: 400,
    Input:
      '{"IdIntegracion":1,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":296,"Cliente":"DEV - MAGUI LEO TECNONETT","FechaComprobante":null,"NumeroComprobante":null,"ImporteComprobante":null,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"0140000701100008710068","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"PROVINCIA","Detalle":"Observaciones: PAYMENTS GROUP S.A. / KONDRATIUK"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"datos.FechaComprobante":["La Fecha del comprobante es obligatoria"],"datos.NumeroComprobante":["El Número de comprobante es obligatorio"],"datos.ImporteComprobante":["El Importe del comprobante es obligatorio"]}},"Data":{"IdIntegracion":1,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":296,"Cliente":"DEV - MAGUI LEO TECNONETT","FechaComprobante":null,"NumeroComprobante":null,"ImporteComprobante":null,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"0140000701100008710068","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"PROVINCIA","Detalle":"Observaciones: PAYMENTS GROUP S.A. / KONDRATIUK"}}',
    Id: 3
  },
  {
    Fecha: '2025-12-26T19:49:33.36',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'ALTA_SOLICITUD',
    NumeroPrecarga: 11816,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":296,"Cliente":"DEV - MAGUI LEO TECNONETT","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"202512254","ImporteComprobante":470000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"0140000701100008710068","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"PROVINCIA","Detalle":"Observaciones: PAYMENTS GROUP S.A. / KONDRATIUK"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"IdSolicitud":11816}}',
    Id: 4
  },
  {
    Fecha: '2025-12-26T20:06:16.133',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"2025122501","ImporteComprobante":70000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"datos.CUILTitular":["El CUIL del titular es obligatorio"],"datos.CuentaCBU":["El CBU es obligatorio"],"datos.CuentaBanco":["El Banco de la cuenta es obligatorio"]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"2025122501","ImporteComprobante":70000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 5
  },
  {
    Fecha: '2025-12-26T20:08:52.637',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11817,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"2025122501","ImporteComprobante":70000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"IdSolicitud":11817}}',
    Id: 6
  },
  {
    Fecha: '2025-12-26T20:22:03.1',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11765,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"20251225088","ImporteComprobante":7880000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11765}}',
    Id: 7
  },
  {
    Fecha: '2025-12-26T20:22:39.127',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: null,
    IdIntegracion: null,
    Estado: 400,
    Input: null,
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"numero":["El numero es obligatorio y debe ser mayor a cero."]}}}',
    Id: 8
  },
  {
    Fecha: '2025-12-26T20:22:55.003',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11765,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11765,"NombreArchivo":"7a515fa4-50d1-4f56-8a02-17fa67b72475_comprobante_4_11765.png"}}',
    Id: 9
  },
  {
    Fecha: '2025-12-26T20:35:56.577',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: null,
    IdIntegracion: null,
    Estado: 400,
    Input: null,
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de negocio","errors":{"Numero":["No se encontró ninguna solicitud con el número 1100765."]}}}',
    Id: 10
  },
  {
    Fecha: '2025-12-26T20:36:44.803',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11766,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-26 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-25 00:00:00","NumeroComprobante":"2025122515","ImporteComprobante":1500000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11766}}',
    Id: 11
  },
  {
    Fecha: '2025-12-26T20:37:00.137',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11766,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11766,"NombreArchivo":"3c9bdc65-954b-41ff-94cf-95f0921f1c23_CartaRespuesta_3__10-12-25(2).pdf"}}',
    Id: 12
  },
  {
    Fecha: '2025-12-27T09:35:10.847',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11769,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122601","ImporteComprobante":450000.00,"NombreTitular":"PG JAVIER MONTIGEL","CUILTitular":"20235929121","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11769}}',
    Id: 13
  },
  {
    Fecha: '2025-12-27T09:35:30.833',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11769,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11769,"NombreArchivo":"b4a7b93f-d3a4-4c25-9e02-5e5b0e47d5d3_Comprobante.pdf"}}',
    Id: 14
  },
  {
    Fecha: '2025-12-27T09:48:30.55',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11771,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122602","ImporteComprobante":245000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11771}}',
    Id: 15
  },
  {
    Fecha: '2025-12-27T09:48:56.493',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11771,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11771,"NombreArchivo":"fc6e0803-0b6f-499f-833c-2d2b317e9231_CtaCte_258_20251114(2).pdf"}}',
    Id: 16
  },
  {
    Fecha: '2025-12-27T09:55:03.07',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122603","ImporteComprobante":55000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"LUCAS RODRIGUEZ","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de negocio","errors":{"datos.CuentaNombre":["El nomnre de la cuenta LUCAS RODRIGUEZ no existe."]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122603","ImporteComprobante":55000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"LUCAS RODRIGUEZ","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 17
  },
  {
    Fecha: '2025-12-27T09:59:38.607',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122603","ImporteComprobante":55000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"asdadadaPAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de negocio","errors":{"datos.CuentaNombre":["Nombre de la cuenta asdadadaPAYMENTS GROUP S.A. incorrecto."]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122603","ImporteComprobante":55000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"asdadadaPAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 18
  },
  {
    Fecha: '2025-12-27T09:59:46.97',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11772,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":262,"Cliente":"DEV - JUAN PILONI (PESOS ARGENTINOS)","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122603","ImporteComprobante":55000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11772}}',
    Id: 19
  },
  {
    Fecha: '2025-12-27T10:00:33.517',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11772,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11772,"NombreArchivo":"803bcf69-69f4-4244-9720-3442d090b150_20251130_1109_FondoTransparente_remix_01kbahe9bnes2r023afhcqwt0d.png"}}',
    Id: 20
  },
  {
    Fecha: '2025-12-27T10:03:05.843',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11772,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11772,"NombreArchivo":"801b8366-ea00-42a3-b778-579d1f9a7f6e_comprTN.jpeg"}}',
    Id: 21
  },
  {
    Fecha: '2025-12-27T10:09:43.663',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11772,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11772,"NombreArchivo":"fd2867c0-9504-4ac7-87d9-ca4948d306bd_comprTN.jpeg"}}',
    Id: 22
  },
  {
    Fecha: '2025-12-27T15:36:26.863',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11773,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":258,"Cliente":"DEV - SERGIO GURZI","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122610","ImporteComprobante":650000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11773}}',
    Id: 23
  },
  {
    Fecha: '2025-12-27T15:36:57.96',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11773,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11773,"NombreArchivo":"73b2cba6-2d51-46dc-a4cf-fece39d28228_comprMP.jpeg"}}',
    Id: 24
  },
  {
    Fecha: '2025-12-27T15:41:49.583',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":null,"Cliente":null,"FechaComprobante":null,"NumeroComprobante":null,"ImporteComprobante":null,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"datos.IdCliente":["El IdCliente es obligatorio"],"datos.FechaComprobante":["La Fecha del comprobante es obligatoria"],"datos.NumeroComprobante":["El Número de comprobante es obligatorio"],"datos.ImporteComprobante":["El Importe del comprobante es obligatorio"]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":null,"Cliente":null,"FechaComprobante":null,"NumeroComprobante":null,"ImporteComprobante":null,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 25
  },
  {
    Fecha: '2025-12-27T15:45:58.553',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":258000,"Cliente":"DEV - SERGIO GURZI","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122610","ImporteComprobante":650000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de negocio","errors":{"datos.IdCliente":["El cliente 258000 - DEV - SERGIO GURZI no existe."]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdCliente":258000,"Cliente":"DEV - SERGIO GURZI","FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122610","ImporteComprobante":650000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"PAYMENTS GROUP S.A.","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 26
  },
  {
    Fecha: '2025-12-27T15:46:52.303',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11773,
    IdIntegracion: null,
    Estado: 400,
    Input: null,
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"Archivo":["No se recibió ningún archivo."]}}}',
    Id: 27
  },
  {
    Fecha: '2025-12-27T15:46:58.897',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 0,
    IdIntegracion: null,
    Estado: 400,
    Input: null,
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"archivo":["Formato de contenido inválido. Se espera multipart/form-data."],"numero":["El numero es obligatorio y debe ser mayor a cero."],"Archivo":["No se recibió ningún archivo."]}}}',
    Id: 28
  },
  {
    Fecha: '2025-12-27T16:36:50.333',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11774,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":258,"FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122611","ImporteComprobante":770000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11774}}',
    Id: 29
  },
  {
    Fecha: '2025-12-27T16:38:51.967',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdClienteDebito":null,"IdClienteCredito":null,"FechaComprobante":null,"NumeroComprobante":null,"ImporteComprobante":null,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de datos obligatorios","errors":{"datos.IdClienteDebito":["El IdClienteDebito es obligatorio"],"datos.IdClienteCredito":["El IdClienteCredito es obligatorio"],"datos.FechaComprobante":["La Fecha del comprobante es obligatoria"],"datos.NumeroComprobante":["El Número de comprobante es obligatorio"],"datos.ImporteComprobante":["El Importe del comprobante es obligatorio"]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdClienteDebito":null,"IdClienteCredito":null,"FechaComprobante":null,"NumeroComprobante":null,"ImporteComprobante":null,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 30
  },
  {
    Fecha: '2025-12-27T16:39:38.817',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: null,
    IdIntegracion: 10,
    Estado: 400,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdClienteDebito":21333,"IdClienteCredito":25833,"FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122611","ImporteComprobante":770000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output:
      '{"OK":false,"Response":{"message":"Errores de validación de negocio","errors":{"datos.IdClienteCredito":["El cliente crédito 25833 no existe."],"datos.IdClienteDebito":["El cliente débito 21333 no existe."]}},"Data":{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdClienteDebito":21333,"IdClienteCredito":25833,"FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"2025122611","ImporteComprobante":770000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}}',
    Id: 31
  },
  {
    Fecha: '2025-12-27T16:41:08.043',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11774,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11774,"NombreArchivo":"31a6c99d-8825-4982-a2b8-0422824466e7_comprMP.jpeg"}}',
    Id: 32
  },
  {
    Fecha: '2025-12-27T16:47:01.327',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11775,
    IdIntegracion: 10,
    Estado: 200,
    Input:
      '{"IdIntegracion":10,"Fecha":"2025-12-27 00:00:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":258,"FechaComprobante":"2025-12-26 00:00:00","NumeroComprobante":"20251226112","ImporteComprobante":660000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11775}}',
    Id: 33
  },
  {
    Fecha: '2025-12-27T20:04:26.6',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11776,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-27 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":228,"FechaComprobante":"2025-12-27 00:00:00","NumeroComprobante":"2025122620","ImporteComprobante":660000.00,"NombreTitular":"PG PASCUAL PEREZ","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11776}}',
    Id: 34
  },
  {
    Fecha: '2025-12-27T20:04:53.007',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11776,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11776,"NombreArchivo":"f5c7b162-af2b-4784-b57b-8f918c443b09_CartaRespuesta_3__10-12-25(1).pdf"}}',
    Id: 35
  },
  {
    Fecha: '2025-12-27T20:09:09.88',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11777,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-27 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":228,"FechaComprobante":"2025-12-27 00:00:00","NumeroComprobante":"2025122621","ImporteComprobante":123000.00,"NombreTitular":"PG / JEREMY","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / PILONI"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11777}}',
    Id: 36
  },
  {
    Fecha: '2025-12-27T20:09:27.1',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11777,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11777,"NombreArchivo":"8b416366-55c6-435e-82e5-9bc5b4d59e99_Comprobante.pdf"}}',
    Id: 37
  },
  {
    Fecha: '2025-12-27T20:14:09.273',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11778,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-27 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":228,"FechaComprobante":"2025-12-27 00:00:00","NumeroComprobante":"2025122622","ImporteComprobante":250000.00,"NombreTitular":"PG / JEREMY","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / JERMEY"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11778}}',
    Id: 38
  },
  {
    Fecha: '2025-12-27T20:14:25.273',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11779,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-27 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":228,"FechaComprobante":"2025-12-27 00:00:00","NumeroComprobante":"2025122622","ImporteComprobante":250000.00,"NombreTitular":"PG / JEREMY","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / JERMEY"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11779}}',
    Id: 39
  },
  {
    Fecha: '2025-12-27T20:14:39.32',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11779,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11779,"NombreArchivo":"e2414baa-d499-4c34-beef-1b33c7186497_Comprobante.pdf"}}',
    Id: 40
  },
  {
    Fecha: '2025-12-27T20:15:45.023',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11780,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-27 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":228,"FechaComprobante":"2025-12-27 00:00:00","NumeroComprobante":"2025122622","ImporteComprobante":550000.00,"NombreTitular":"PG / JEREMY","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / JERMEY"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11780}}',
    Id: 41
  },
  {
    Fecha: '2025-12-27T20:17:07.76',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11781,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-27 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":228,"FechaComprobante":"2025-12-27 00:00:00","NumeroComprobante":"2025122622","ImporteComprobante":550000.00,"NombreTitular":"PG / JEREMY","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A. / JERMEY"}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11781}}',
    Id: 42
  },
  {
    Fecha: '2025-12-27T20:17:51.033',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11781,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11781,"NombreArchivo":"7fe0b1b4-0189-45b0-a024-ff0e54f4995b_Comprobante.pdf"}}',
    Id: 43
  },
  {
    Fecha: '2025-12-28T21:09:06.347',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11783,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-28 08:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":256,"FechaComprobante":"2025-12-28 00:00:00","NumeroComprobante":"2025122622","ImporteComprobante":550000.00,"NombreTitular":"PG / ZAPALA","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A."}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11783}}',
    Id: 44
  },
  {
    Fecha: '2025-12-28T21:09:21.98',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11783,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11783,"NombreArchivo":"9d3a1b1e-9fdd-4294-8e9d-3d15e4705ffd_comprMP.jpeg"}}',
    Id: 45
  },
  {
    Fecha: '2025-12-28T21:56:21.453',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ALTA',
    NumeroPrecarga: 11787,
    IdIntegracion: 987610,
    Estado: 200,
    Input:
      '{"IdIntegracion":987610,"Fecha":"2025-12-28 12:15:00","Moneda":"ARS","IdClienteDebito":213,"IdClienteCredito":256,"FechaComprobante":"2025-12-28 00:00:00","NumeroComprobante":"2025122822","ImporteComprobante":88000.00,"NombreTitular":"PG / ZAPALA","CUILTitular":"20234445551","CuentaCBU":"","CuentaNombre":"","CuentaBanco":"","Detalle":"Observaciones: PAYMENTS GROUP S.A."}',
    Output: '{"OK":true,"Response":"Los datos se actualizaron correctamente.","Data":{"Numero":11787}}',
    Id: 46
  },
  {
    Fecha: '2025-12-28T21:56:35.393',
    TipoIntegracion: 'BOT_WHATSAPP',
    Accion: 'SOLICITUD_ADJUNTO',
    NumeroPrecarga: 11787,
    IdIntegracion: null,
    Estado: 200,
    Input: null,
    Output:
      '{"OK":true,"Response":"Archivo cargado correctamente.","Data":{"Numero":11787,"NombreArchivo":"ff4d9803-cfa5-4b11-b9f2-bac930043a49_mp302f6272-980d-4841-b371-141481288e15BOYSNET6.jpeg"}}',
    Id: 47
  }
];

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly records: IntegrationViewModel[] = RAW_DATA.map((record) => ({
    ...record,
    formattedInput: this.formatJson(record.Input),
    formattedOutput: this.formatJson(record.Output)
  }));

  private formatJson(value: string | null): string {
    if (!value) {
      return 'Sin datos.';
    }

    try {
      return JSON.stringify(JSON.parse(value), null, 2);
    } catch {
      return value;
    }
  }
}
