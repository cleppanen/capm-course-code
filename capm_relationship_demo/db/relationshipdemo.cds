namespace relationshipdemo.db;
using { cuid, managed } from '@sap/cds/common';

entity Header : cuid, managed {
    key ID: UUID;
    description: String;
    item_details: Association to many Items on item_details.headerID = $self.ID;
}

entity Items {
    key ID: UUID;
    headerID: UUID;
    product: String;
    quantity: Integer;
}

entity SalesOrderHeader {
    key ID: UUID;
    description: String;
    item_details_composition: Composition of many SalesOrderItems on item_details_composition.header = $self;
}

entity SalesOrderItems {
    key ID: UUID;
    header : Association to SalesOrderHeader;
    product: String;
    quantity: Integer;
}