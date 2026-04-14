<!DOCTYPE html>
<html>

<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 13px;
            margin: 40px;
            color: #333;
        }

        .header {
            display: flex;
            justify-content: space-between;
        }

        .title {
            text-align: center;
            margin-top: 10px;
        }

        .box {
            border: 1px solid #ddd;
            padding: 10px;
            margin-top: 15px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        th {
            background: #f5f5f5;
        }

        th,
        td {
            border: 1px solid #ccc;
            padding: 8px;
            text-align: left;
        }

        .right {
            text-align: right;
        }

        .signatures {
            margin-top: 50px;
            display: flex;
            justify-content: space-between;
        }

        .sign-box {
            width: 45%;
            text-align: center;
        }

        .line {
            margin-top: 50px;
            border-top: 1px solid #000;
        }
    </style>
</head>

<body>

    <!-- HEADER -->
    <div class="header">
        <div>
            <h3>TFC SHOP</h3>
            <p>Douala - Cameroun</p>
            <p>Tél: +237 XXX XXX XXX</p>
        </div>

        <div class="right">
            <strong>FACTURE</strong><br>
            N°: {{ $sale->invoice_number }}<br>
            Date: {{ $sale->created_at->format('d/m/Y') }}
        </div>
    </div>

    <!-- CLIENT -->
    <div class="box">
        <strong>Client :</strong> {{ $sale->client->name ?? 'Anonyme' }} <br>
        <strong>Téléphone :</strong> {{ $sale->client->phone ?? '-' }}
    </div>

    <!-- PRODUITS -->
    <table>
        <thead>
            <tr>
                <th>Produit</th>
                <th>IMEI</th>
                <th>Prix</th>
            </tr>
        </thead>

        <tbody>
            @foreach($sale->items as $item)
            <tr>
                <td>
                    {{ $item->phone->variant->product->brand ?? '' }}
                    {{ $item->phone->variant->model ?? '' }}
                </td>

                <td>
                    {{ $item->phone->imei ?? '-' }}
                </td>

                <td>
                    {{ number_format($item->price) }} FCFA
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <!-- TOTAL -->
    <div class="box right">
        <p><strong>Total :</strong> {{ number_format($sale->total) }} FCFA</p>
        <p><strong>Payé :</strong> {{ number_format($sale->paid_amount) }} FCFA</p>
        <p><strong>Reste :</strong> {{ number_format($sale->remaining_amount) }} FCFA</p>

        <p>
            <strong>Statut :</strong>
            {{ $sale->payment_status === 'paid' ? 'Payé' : 'Crédit' }}
        </p>
    </div>

    <!-- SIGNATURES -->
    <div class="signatures">

        <div class="sign-box">
            <p>Signature Client</p>
            <div class="line"></div>
        </div>

        <div class="sign-box">
            <p>Signature TFC SHOP</p>
            <div class="line"></div>
        </div>

    </div>

</body>

</html>