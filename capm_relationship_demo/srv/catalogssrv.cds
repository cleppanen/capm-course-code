using { relationshipdemo.db as rel_demo } from '../db/relationshipdemo';

service RelationshipService {
    entity HeaderSet as projection on rel_demo.Header;
    entity ItemSet as projection on rel_demo.Items;
    entity SalesOrderHeader as projection on rel_demo.SalesOrderHeader;
    entity SalesOrderItems as projection on rel_demo.SalesOrderItems;
}

annotate RelationshipService.SalesOrderHeader with @(
    UI: {
        SelectionFields  : [
            ID, description
        ],
        LineItem  : [
            { $Type: 'UI.DataField', Value : 'ID' },
            { $Type: 'UI.DataField', Value : 'description'}
        ],
    }
);

annotate RelationshipService.SalesOrderItems with @(
    UI : {
        LineItem  : [
            { $Type: 'UI.DataField', Value : 'ID' },
            { $Type: 'UI.DataField', Value : 'product'}
        ],
    }
)