export enum RequestAction {
    CREATE = 'create',          // cuando se crea la solicitud
    UPDATE = 'update',          // cuando se actualiza información
    ASSIGN = 'assign',          // cuando se asigna a un usuario
    UNASSIGN = 'unassign',      // cuando se desasigna
    REOPEN = 'reopen',          // cuando se reabre una solicitud cerrada
    RESPOND = 'respond',        // cuando alguien responde/comenta
    CLOSE = 'close',            // cuando se cierra la solicitud
    CANCEL = 'cancel',          // cuando se cancela antes de terminar
    APPROVE = 'approve',        // cuando se aprueba algo relacionado
    REJECT = 'reject',          // cuando se rechaza
  }