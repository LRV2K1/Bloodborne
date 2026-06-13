import _ActorDataModel from "./abstract/actor-data-model.mjs";
import _ItemDataModel from "./abstract/item-data-model.mjs";
import _SparseDataModel from "./abstract/sparse-data-model.mjs";
import _SystemDataModel from "./abstract/system-data-model.mjs";

export default class SystemDataModel extends _SystemDataModel {
  constructor(...args) {
    foundry.utils.logCompatibilityWarning(
      "`bb1e.dataModels.SystemDataModel has been moved to `bb1e.dataModels.abstract.SystemDataModel",
      { since: "BB1e 5.1", until: "BB1e 6.0", once: true }
    );
    super(...args);
  }
}

export class ActorDataModel extends _ActorDataModel {
  constructor(...args) {
    foundry.utils.logCompatibilityWarning(
      "`bb1e.dataModels.ActorDataModel has been moved to `bb1e.dataModels.abstract.ActorDataModel",
      { since: "BB1e 5.1", until: "BB1e 6.0", once: true }
    );
    super(...args);
  }
}

export class ItemDataModel extends _ItemDataModel {
  constructor(...args) {
    foundry.utils.logCompatibilityWarning(
      "`bb1e.dataModels.ItemDataModel has been moved to `bb1e.dataModels.abstract.ItemDataModel",
      { since: "BB1e 5.1", until: "BB1e 6.0", once: true }
    );
    super(...args);
  }
}

export class SparseDataModel extends _SparseDataModel {
  constructor(...args) {
    foundry.utils.logCompatibilityWarning(
      "`bb1e.dataModels.SparseDataModel has been moved to `bb1e.dataModels.abstract.SparseDataModel",
      { since: "BB1e 5.1", until: "BB1e 6.0", once: true }
    );
    super(...args);
  }
}
