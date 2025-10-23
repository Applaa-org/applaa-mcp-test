interface SQLiteMCP {
  create_table: (params: {
    appPath: string;
    tableName: string;
    schema: string;
  }) => Promise<any>;
  
  insert_data: (params: {
    appPath: string;
    tableName: string;
    data: Record<string, any>;
  }) => Promise<any>;
  
  query_data: (params: {
    appPath: string;
    query: string;
    params?: any[];
  }) => Promise<{ data: any[] }>;
  
  update_data: (params: {
    appPath: string;
    tableName: string;
    data: Record<string, any>;
    where: Record<string, any>;
  }) => Promise<any>;
  
  delete_data: (params: {
    appPath: string;
    tableName: string;
    where: Record<string, any>;
  }) => Promise<any>;
}

interface Window {
  sqlite?: SQLiteMCP;
}