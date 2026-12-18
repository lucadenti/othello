codeunit 50101 "Purchase Invoice QR Mgt"
{
    procedure FindPurchaseInvoice(PurchaseInvoiceNo: Code[20]; var PurchaseInvoice: Record "Purchase Header"): Boolean
    var
        PurchaseHeader: Record "Purchase Header";
    begin
        PurchaseHeader.SetRange("Document Type", PurchaseHeader."Document Type"::Invoice);
        PurchaseHeader.SetRange("No.", PurchaseInvoiceNo);
        if not PurchaseHeader.FindFirst() then
            exit(false);
        PurchaseInvoice := PurchaseHeader;
        exit(true);
    end;

    procedure FindPurchaseInvoiceBySystemId(PurchaseInvoiceSystemId: Guid; var PurchaseInvoice: Record "Purchase Header"): Boolean
    var
        PurchaseHeader: Record "Purchase Header";
    begin
        PurchaseHeader.SetRange("Document Type", PurchaseHeader."Document Type"::Invoice);
        PurchaseHeader.SetRange(SystemId, PurchaseInvoiceSystemId);
        if not PurchaseHeader.FindFirst() then
            exit(false);
        PurchaseInvoice := PurchaseHeader;
        exit(true);
    end;

    procedure CopyQRFields(SourcePurchaseHeader: Record "Purchase Header"; var TargetPurchaseHeader: Record "Purchase Header")
    begin
        TargetPurchaseHeader.Validate("Swiss QR-Bill", SourcePurchaseHeader."Swiss QR-Bill");
        TargetPurchaseHeader.Validate("Swiss QR-Bill IBAN", SourcePurchaseHeader."Swiss QR-Bill IBAN");
        TargetPurchaseHeader.Validate("Swiss QR-Bill Bill Info", SourcePurchaseHeader."Swiss QR-Bill Bill Info");
        TargetPurchaseHeader.Validate("Swiss QR-Bill Unstr. Message", SourcePurchaseHeader."Swiss QR-Bill Unstr. Message");
        TargetPurchaseHeader.Validate("Swiss QR-Bill Amount", SourcePurchaseHeader."Swiss QR-Bill Amount");
        TargetPurchaseHeader.Validate("Swiss QR-Bill Currency", SourcePurchaseHeader."Swiss QR-Bill Currency");
        TargetPurchaseHeader.Validate("Swiss QR-Bill Has Zero Amount", SourcePurchaseHeader."Swiss QR-Bill Has Zero Amount");
        TargetPurchaseHeader.Validate("Payment Reference", SourcePurchaseHeader."Payment Reference");
    end;
}
